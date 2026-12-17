# RumoFi: planos e anúncios

## Regras aprovadas

- Download gratuito; público-alvo de 18 anos ou mais.
- Gratuito: até dois blocos, com lançamentos nos blocos e anúncios no Android.
- Premium: R$ 19,99 por mês no Brasil, conforme o plano ativo na Google Play, com vários blocos, planejamento financeiro e sem anúncios.
- Ao encerrar o Premium, os registros existentes permanecem acessíveis. A criação de blocos adicionais exige renovar a assinatura.
- O app consulta `entitlements/{uid}` no Firestore. Só o servidor pode gravar esse documento. Estado desconhecido oculta os anúncios e aguarda confirmação para liberar novos recursos.

## Google Play

### Atualização 1.0.3

- O plano gratuito passa a permitir até dois blocos no total, incluindo cartões de crédito. Excluir um bloco libera espaço para outro; o terceiro exige Premium.
- Abrir um formulário dispensa o aviso da ação anterior, evitando que a mensagem de exclusão cubra a confirmação do novo bloco.
- 95 testes automatizados passaram. AAB 1.0.3 (`versionCode` 4) enviado à Play Console em 17/12/2026 e publicado no teste interno.
- A versão 1.0.2 do teste fechado já aparecia como ativa. A atualização 1.0.3 foi enviada para revisão na mesma faixa Alpha; o Console confirmou "1 mudança enviada para revisão" e "Alterações em análise". A aprovação da atualização ainda está pendente.

### Verificação técnica e envio em 17/12/2026

- AAB 1.0.2 (`versionCode` 3) gerado e com assinatura verificada. O pacote mantém `app.fazmeucontrole.mobile` e API 36.
- O endereço de validação foi corrigido para o Firebase exclusivo `rumofi-69b1e`, tanto na configuração local quanto no AAB. O build rejeita endereços diferentes e usa o endpoint correto por padrão quando não há variável configurada.
- 94 testes do aplicativo e um teste HTTP do backend passaram; a sintaxe das funções foi validada. Uma compilação com o endereço antigo foi bloqueada como esperado.
- As funções `validateGooglePlaySubscription` e `googlePlayRtdn` foram atualizadas em 15/12 para reconhecer o plano `premium-mensal`. A API Google Play Android Developer está habilitada.
- O tópico `projects/rumofi-69b1e/topics/rumofi-google-play-rtdn` existe e a conta oficial de notificações do Google Play já possui `roles/pubsub.publisher` nele.
- Conta de serviço das funções: `1029093351080-compute@developer.gserviceaccount.com`, cadastrada e ativa na Play Console em 16/12, com leitura e permissões de dados financeiros e gerenciamento de pedidos/assinaturas somente para o RumoFi.
- A Play Console está vinculada ao tópico RTDN correto e confirmou o envio de uma notificação de teste.
- Os seis fingerprints SHA-1/SHA-256 das chaves de assinatura da Play foram adicionados ao app Android no Firebase. A configuração Android foi baixada novamente, mantendo o cliente OAuth web existente.
- Produto `rumofi_premium` e plano `premium-mensal` já estavam ativos. O preço Brasil é BRL 19,99; foi preservado e alinhado ao texto inicial do app. App e servidor usam a identidade do plano definida em `functions/play-config.mjs`.
- AAB disponível em `android/app/build/outputs/bundle/release/app-release.aab`; cópia de entrega em `../output/rumofi/1.0.2/RumoFi-1.0.2.aab`.
- SHA-256 do AAB enviado: `FF47583B607D8B54FBB89BE7B2E7B37850937222125D2E718DDFA96F965FE1A0`.
- Teste interno: versão 1.0.2 salva e publicada em 17/12. A lista existente tem dois e-mails. Link para as contas autorizadas: https://play.google.com/apps/internaltest/4699829426161164564.
- Teste fechado Alpha: versão 1.0.2, distribuição no Brasil e lista existente `Endrio` configuradas. As 14 mudanças, incluindo a página da loja e as declarações, foram enviadas em 17/12; o Console confirmou "Alterações em análise". Isso ainda não é aprovação nem publicação pública.
- Link de inscrição no teste fechado, após aprovação e disponibilização para as contas autorizadas: https://play.google.com/apps/testing/app.fazmeucontrole.mobile. Os dois e-mails cadastrados não equivalem a dois participantes inscritos. Ainda é necessário reunir pelo menos 12 testadores, obter a adesão ao teste fechado e manter a participação por 14 dias consecutivos antes de solicitar acesso à produção.
- Único aviso do AAB na revisão: ausência de arquivo de desofuscação. A compilação usa `minifyEnabled false`, portanto não gera esse arquivo.
- O acesso à produção está bloqueado até completar o teste fechado com 12 participantes por 14 dias. A consulta ao painel em 15/12 mostrava zero participantes.
- Pendente em aparelho: login Google, sincronização, exclusão da conta, compra/restauração/cancelamento e consentimento/anúncios. Nenhum aparelho estava conectado por ADB durante esta verificação.

### Estado registrado em 18/09/2026

- Página da loja com descrição, ícone, arte de destaque e três capturas: salva e pronta para revisão.
- Declarações de conteúdo e segurança dos dados: salvas. Site e contato público cadastrados.
- Firebase com faturamento ativo. Funções `validateGooglePlaySubscription` e `googlePlayRtdn` publicadas em `us-central1`.
- Endpoint online validado: retorna HTTP 401 para ausência de login e token inválido. A primeira requisição inicializa o Admin SDK antes de verificar o login.
- Limpeza dos artefatos de funções após 14 dias configurada.
- Mensagem UMP do AdMob publicada para o RumoFi, em português e inglês, com aceitar, recusar e gerenciar opções. Exibição em aparelho ainda precisa de teste.
- Pendente: cadastro e ativação do produto mensal, permissões de compras da conta de serviço na Play, teste de compra/restauração/cancelamento e liberação da versão de teste.
- A configuração da assinatura e os testes de compra não foram concluídos nesse registro. Publicar as funções não habilita a venda por si só.

- Pacote: `app.fazmeucontrole.mobile`.
- Produto de assinatura: `rumofi_premium`.
- Plano base: `premium-mensal`, renovação mensal automática; preço Brasil: BRL 19,99.
- Validar com compras de teste antes de disponibilizar a venda.
- Configurar a conta de serviço das funções com as permissões de assinatura na Play Console e a API Google Play Android Developer habilitada.
- Configurar as notificações de assinatura (RTDN) no tópico `projects/rumofi-69b1e/topics/rumofi-google-play-rtdn` e conceder publicação a `google-play-developer-notifications@system.gserviceaccount.com`.
- A URL de validação deve ser configurada em `VITE_RUMOFI_BILLING_ENDPOINT` somente após confirmar o deploy e o acesso à API.
- A compra precisa carregar o identificador SHA-256 da conta RumoFi; o servidor compara esse vínculo antes de liberar o acesso.
- A conta exclusiva de revisão recebeu um documento administrativo com `source: store_review`. Não há bypass geral no aplicativo. As credenciais ficam fora do repositório.

## AdMob

- App Android RumoFi: `ca-app-pub-5960094893354416~4672932627`.
- Banner gratuito: `ca-app-pub-5960094893354416/5367067192`.
- Debug usa o banner de teste do Google; release usa o banner acima.
- Consentimento UMP antes de iniciar o SDK de publicidade. O app solicita anúncios não personalizados e oferece revisão das opções de privacidade quando exigida.
- Banner oculto em formulários, login, planejamento, assinatura e segundo plano; destruído ao sair ou ativar Premium.
- Depois da publicação, vincular o pacote na AdMob e concluir a revisão do app. A aprovação da conta AdMob não confirma a aprovação do aplicativo.
- Site do desenvolvedor: https://rumofi-69b1e.web.app.
- `app-ads.txt`: https://rumofi-69b1e.web.app/app-ads.txt.

## Contato e páginas públicas

- Suporte: endriocardoso964@gmail.com.
- Política: https://rumofi-69b1e.web.app/privacy.
- Exclusão: https://rumofi-69b1e.web.app/delete-account.
- As páginas são publicadas com `firebase deploy --only hosting --project rumofi-69b1e`.

## Validação Android no Windows

Use JDK 21; o JBR 25 do Android Studio atual não é compatível com o Gradle deste projeto. Neste ambiente, o JDK 21 está em `C:/Program Files/Eclipse Adoptium/jdk-21.0.12.8-hotspot`.

Para usar as autoridades certificadoras já confiadas pelo Windows, quando necessário, execute o Gradle com `-Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE`. Não desabilite a verificação TLS.

Sincronização, testes unitários e build não substituem a validação do banner e da compra em aparelho Android ou emulador com Google Play.
