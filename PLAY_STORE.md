# Checklist de publicação na Play Store

## Antes do primeiro envio

Estado atual de configuração: consulte `MONETIZATION.md`. Os itens abaixo são critérios de verificação; a conclusão do cadastro da loja não significa aprovação ou publicação do app.

Em 17/12/2026, a versão 1.0.2 foi publicada no teste interno e enviada à análise no teste fechado Alpha, com distribuição no Brasil. A lista cadastrada contém dois e-mails; falta reunir e inscrever ao menos 12 participantes no teste fechado e cumprir os 14 dias consecutivos exigidos antes de solicitar acesso à produção. O teste interno não substitui esse período. As compras e os fluxos principais ainda precisam de validação em aparelho.

- Confirmar o nome comercial do aplicativo.
- Confirmar o identificador definitivo do pacote Android.
- Definir o modelo de venda: download pago ou assinatura dentro do aplicativo.
- Publicar a política de privacidade em uma URL pública e preencher a seção de segurança dos dados.
- Declarar coleta de nome, e-mail, telefone, identificador da conta e dados financeiros informados pelo usuário.
- Informar que os dados são usados para conta, suporte e sincronização; marketing depende de autorização opcional.
- Informar no formulário de segurança que os dados trafegam com criptografia do Firebase.
- Disponibilizar também fora do aplicativo uma página pública para solicitar exclusão da conta.
- Preparar ícone, imagens da loja, descrição curta e descrição completa.

## Compilação assinada

1. Instalar o Android Studio com o SDK Android 36.
2. Criar uma chave de upload e guardá-la fora do repositório.
3. Copiar `android/keystore.properties.example` para `android/keystore.properties` e preencher localmente. O Gradle recusa gerar `release` sem essa configuração; chave e senhas não entram no Git.
4. Atualizar `versionCode` e `versionName`.
5. Executar `npm run android:bundle`.
6. Enviar o arquivo AAB assinado para uma faixa de teste interno.

## Produto

A base atual exige uma conta RumoFi e sincroniza os dados financeiros entre dispositivos pelo Firebase. O usuário também consegue excluir conta e dados dentro do aplicativo.

## Assinatura Google Play

O aplicativo já possui a tela de assinatura, restauração, gerenciamento da compra e o plugin nativo de Billing. O backend em `functions/` valida o token com a Google Play Developer API antes de gravar o entitlement em `entitlements/{uid}`.

1. No Play Console, conferir a assinatura existente `rumofi_premium` e o plano ativo `premium-mensal`. A identidade usada pelo app e pelo backend está em `functions/play-config.mjs`; as variáveis locais precisam coincidir com ela.
2. Vincular no Play Console a conta de serviço usada pelo Firebase com permissão para consultar e reconhecer compras.
3. Criar o tópico Pub/Sub `rumofi-google-play-rtdn` e apontá-lo nas Real-time developer notifications da assinatura.
4. Instalar as dependências e publicar as funções: `npm install --prefix functions` e `firebase deploy --only functions`.
5. Copiar `.env.example` para `.env.local`, preencher o endpoint da função e gerar o build Android novamente.
6. Publicar primeiro em teste interno e validar a distribuição e a compra pela Play Store com uma conta de teste de licença. Os testadores de licença também podem testar o Billing em builds de depuração instalados diretamente, conforme a [documentação do Google](https://developer.android.com/google/play/billing/test?hl=pt-br).

O build verifica `VITE_RUMOFI_BILLING_ENDPOINT` antes de empacotar o aplicativo. Somente o endpoint `https://us-central1-rumofi-69b1e.cloudfunctions.net/validateGooglePlaySubscription` é aceito; uma configuração de outro projeto interrompe a compilação. Sem variável de ambiente, o app usa esse mesmo endpoint padrão.

O plano ativo custa R$ 19,99 por mês no Brasil. A tela apresenta esse valor enquanto a loja não retorna o produto; ao disponibilizar a compra, prevalece o preço informado pela Google Play. O plano gratuito permite até dois blocos e tem anúncios; o Premium libera vários blocos, planejamento e remove anúncios. Política de privacidade, acesso para revisão e produto mensal já estão cadastrados. A compra, restauração e o cancelamento ainda precisam ser testados em aparelho com uma conta de teste de licença.

## Verificação

- `npm test`: regras financeiras, acesso aos planos, sincronização e anúncios.
- `npm --prefix functions test`: primeira chamada HTTP do servidor e rejeição de login inválido.
- `npm --prefix functions run check`: sintaxe das funções.
- AAB assinado e compra de teste no Android são verificações separadas dos testes de código.
