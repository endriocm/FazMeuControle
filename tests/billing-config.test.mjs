import assert from "node:assert/strict";
import { test } from "node:test";
import { createRumoFiBillingConfig, RUMOFI_BILLING_ENDPOINT } from "../billing-config.mjs";

test("compras usam o Firebase do RumoFi mesmo sem arquivo de ambiente", () => {
  assert.deepEqual(createRumoFiBillingConfig(), {
    productId: "rumofi_premium",
    basePlanId: "premium-mensal",
    verificationEndpoint: RUMOFI_BILLING_ENDPOINT,
  });
});

test("bloqueia um plano diferente do configurado na Play e no servidor", () => {
  assert.throws(() => createRumoFiBillingConfig({
    VITE_RUMOFI_SUBSCRIPTION_BASE_PLAN_ID: "monthly",
  }), /plano ativo premium-mensal/);
  assert.throws(() => createRumoFiBillingConfig({
    VITE_RUMOFI_SUBSCRIPTION_PRODUCT_ID: "outro_produto",
  }), /rumofi_premium/);
});

test("aceita o endpoint próprio configurado no ambiente", () => {
  assert.equal(createRumoFiBillingConfig({
    VITE_RUMOFI_BILLING_ENDPOINT: ` ${RUMOFI_BILLING_ENDPOINT} `,
  }).verificationEndpoint, RUMOFI_BILLING_ENDPOINT);
});

test("bloqueia configurações que enviariam tokens para outro destino", () => {
  for (const endpoint of [
    "https://us-central1-pwr-endrio.cloudfunctions.net/validateGooglePlaySubscription",
    "https://example.com/validateGooglePlaySubscription",
    RUMOFI_BILLING_ENDPOINT.replace("https:", "http:"),
    `${RUMOFI_BILLING_ENDPOINT}?redirect=https://example.com`,
    "",
  ]) {
    assert.throws(() => createRumoFiBillingConfig({
      VITE_RUMOFI_BILLING_ENDPOINT: endpoint,
    }), /projeto rumofi-69b1e/);
  }
});
