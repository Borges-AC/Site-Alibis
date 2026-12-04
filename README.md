# Alibis

Aplicação web desenvolvida com React, Vite, Tailwind CSS e Firebase.

## Executar localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Configuração

O Firebase é configurado por variáveis de ambiente `VITE_FIREBASE_*`, definidas em `src/firebase.js`. Para usar outro projeto Firebase, configure os valores correspondentes em um arquivo `.env` local, que não é enviado ao Git.

A configuração web do Firebase é incorporada ao aplicativo no navegador. Não coloque credenciais administrativas ou outros segredos nessas variáveis.

Opcionalmente, `VITE_APK_URL` pode apontar o botão de download para um APK hospedado em uma URL pública.

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
