# Gelatina Mounjaro — Site com Integração PIX

Landing page do produto **Gelatina Mounjaro** com checkout PIX integrado via [Freepay](https://freepaybrasil.com).

## Estrutura de Pastas

```
monjaro/
├── api/
│   └── create-pix.js       # Handler da API de pagamento PIX (Freepay)
├── assets/
│   ├── index--YUisHCK.js   # Bundle React do site
│   ├── index-CYUV9z_w.css  # Estilos do site
│   └── *.png / *.jpg       # Imagens do site
├── scripts/
│   └── utms/
│       └── latest.js       # Script UTMify
├── ~flock.js               # Script de analytics Tinybird
├── index.html              # HTML principal (com modal PIX integrado)
├── server.js               # Servidor Express
├── package.json
├── .env.example            # Modelo de variáveis de ambiente
└── README.md
```

## Como Executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` e preencha com suas credenciais da Freepay:

```env
FREEPAY_PUBLIC_KEY=sua_chave_publica
FREEPAY_SECRET_KEY=sua_chave_secreta
```

### 3. Iniciar o servidor

```bash
npm start
```

O site estará disponível em `http://localhost:3000`.

## Como Funciona a Integração PIX

1. O visitante navega pela landing page normalmente.
2. Ao clicar em **"QUERO MINHA GELATINA AGORA!"** (botão de compra), um modal de checkout é aberto.
3. O cliente preenche **nome completo**, **CPF** e **e-mail**.
4. O frontend envia os dados para `POST /api/create-pix`.
5. O servidor chama a API da Freepay e retorna o **QR Code PIX** e o **código Copia e Cola**.
6. O cliente escaneia o QR Code ou copia o código para pagar.

## Variáveis de Ambiente

| Variável               | Obrigatório | Descrição                                      |
|------------------------|-------------|------------------------------------------------|
| `FREEPAY_PUBLIC_KEY`   | ✅ Sim      | Chave pública da conta Freepay                 |
| `FREEPAY_SECRET_KEY`   | ✅ Sim      | Chave secreta da conta Freepay                 |
| `FREEPAY_POSTBACK_URL` | ❌ Não      | URL para receber notificações de pagamento     |
| `PORT`                 | ❌ Não      | Porta do servidor (padrão: `3000`)             |

## Deploy

O projeto pode ser hospedado em qualquer plataforma que suporte Node.js:

- **Railway**: `railway up`
- **Render**: conecte o repositório e configure `npm start` como comando de start
- **VPS/Servidor próprio**: use PM2 para manter o processo ativo (`pm2 start server.js`)

> **Importante:** Configure sempre as variáveis de ambiente `FREEPAY_PUBLIC_KEY` e `FREEPAY_SECRET_KEY` na plataforma de hospedagem. Nunca as inclua diretamente no código.
