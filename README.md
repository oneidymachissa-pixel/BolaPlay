# BolaPlay — MVP Android

BolaPlay é um projecto inicial Android em Expo / React Native com interface escura de estilo desportivo.

## Incluído nesta versão
- Ecrã inicial e navegação: Início, Jogos, Competições e Favoritos.
- Pesquisa por equipa e competição.
- Filtros por competição.
- Favoritos guardados localmente no dispositivo (AsyncStorage).
- Estrutura EAS para gerar APK Android.
- Aviso claro: jogos de exemplo, sem resultados ou transmissões em tempo real.

## Executar para testes
1. Instalar Node.js LTS.
2. Extrair o ZIP e abrir a pasta `bolaplay_android`.
3. Executar `npm install`.
4. Executar `npx expo start`.
5. Instalar Expo Go no Android e ler o QR code apresentado.

## Gerar um APK Android
É necessário ter uma conta Expo/EAS:
1. `npm install -g eas-cli`
2. `eas login`
3. `eas build -p android --profile preview`

O perfil `preview` em `eas.json` gera um APK de distribuição interna. A compilação ocorre na infraestrutura EAS e exige autenticação. Este pacote é o código-fonte, não um APK já compilado.

## Antes de publicar
- Substituir os jogos demonstrativos por uma API licenciada de fixtures/resultados.
- Integrar horários, fusos, emblemas, classificações e estados em direto a partir de uma fonte fiável.
- Integrar apenas transmissões oficiais gratuitas ou autorizadas, respeitando direitos territoriais e termos das plataformas.
- Adicionar política de privacidade, suporte, ícone definitivo, screenshots e configuração de publicação.
- Testar em dispositivos Android reais.

## Limites desta entrega
A aplicação ainda não tem dados desportivos reais, serviço de streaming, notificações push, backend ou conta de utilizador. Esses serviços dependem de fornecedores, credenciais e/ou acordos externos. Não anunciar a aplicação como serviço de transmissão ao vivo até essas integrações estarem concluídas.
