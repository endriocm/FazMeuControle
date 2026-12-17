import { RUMOFI_PLAY_CONFIG } from "./functions/play-config.mjs";

export const RUMOFI_BILLING_ENDPOINT =
  "https://us-central1-rumofi-69b1e.cloudfunctions.net/validateGooglePlaySubscription";

export function createRumoFiBillingConfig(env = {}) {
  const verificationEndpoint = String(
    env.VITE_RUMOFI_BILLING_ENDPOINT ?? RUMOFI_BILLING_ENDPOINT,
  ).trim();

  if (verificationEndpoint !== RUMOFI_BILLING_ENDPOINT) {
    throw new Error(
      "VITE_RUMOFI_BILLING_ENDPOINT deve apontar para a validação de compras do projeto rumofi-69b1e.",
    );
  }

  const productId = String(env.VITE_RUMOFI_SUBSCRIPTION_PRODUCT_ID || RUMOFI_PLAY_CONFIG.productId);
  const basePlanId = String(env.VITE_RUMOFI_SUBSCRIPTION_BASE_PLAN_ID || RUMOFI_PLAY_CONFIG.basePlanId);
  if (productId !== RUMOFI_PLAY_CONFIG.productId || basePlanId !== RUMOFI_PLAY_CONFIG.basePlanId) {
    throw new Error("A assinatura deve usar rumofi_premium e o plano ativo premium-mensal da Google Play.");
  }

  return Object.freeze({
    productId,
    basePlanId,
    verificationEndpoint,
  });
}
