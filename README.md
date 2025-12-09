# 🌐 WebWorld - Site Institucional

Site profissional e moderno para agência digital, construído com as tecnologias mais atuais do mercado.

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** (versão 18 ou superior) - [Baixar aqui](https://nodejs.org/)
- **npm** (vem junto com o Node.js)

### Como verificar se está instalado?

Abra o **Prompt de Comando** (Windows) ou **Terminal** (Mac/Linux) e digite:

```bash
node --version
npm --version
```

Se aparecer um número de versão, está tudo certo! ✅

## 🚀 Como Começar (Passo a Passo)

### Passo 1: Abrir a Pasta do Projeto

1. Abra o **Explorador de Arquivos** (Windows) ou **Finder** (Mac)
2. Navegue até a pasta do projeto: `C:\Users\Usuario\Downloads\empresa`
3. Clique com o botão direito na pasta e escolha **"Abrir no Terminal"** ou **"Abrir no Prompt de Comando"**

   **OU**

   Abra o Terminal/Prompt de Comando e digite:
   ```bash
   cd C:\Users\Usuario\Downloads\empresa
   ```

### Passo 2: Instalar as Dependências

No terminal que você acabou de abrir, digite:

```bash
npm install
```

**O que isso faz?** Baixa todas as bibliotecas necessárias para o projeto funcionar.

⏱️ **Tempo:** Pode levar 1-3 minutos na primeira vez.

✅ **Quando terminar:** Você verá uma mensagem como "added 118 packages" ou similar.

### Passo 3: Iniciar o Servidor

Ainda no mesmo terminal, digite:

```bash
npm run dev
```

**O que isso faz?** Inicia o servidor de desenvolvimento local.

✅ **Quando funcionar:** Você verá uma mensagem como:
```
✓ Ready in 2.3s
○ Local: http://localhost:3000
```

### Passo 4: Abrir no Navegador

1. Abra seu navegador (Chrome, Firefox, Edge, etc.)
2. Digite na barra de endereço: `http://localhost:3000`
3. Pressione Enter

🎉 **Pronto!** Seu site está funcionando!

## 📱 Onde Executar os Comandos?

### Windows

1. **Prompt de Comando:**
   - Pressione `Win + R`
   - Digite `cmd` e pressione Enter
   - Navegue até a pasta: `cd C:\Users\Usuario\Downloads\empresa`

2. **PowerShell:**
   - Pressione `Win + X`
   - Escolha "Windows PowerShell"
   - Navegue até a pasta: `cd C:\Users\Usuario\Downloads\empresa`

3. **VS Code (Recomendado):**
   - Abra o VS Code
   - Abra a pasta do projeto
   - Pressione `Ctrl + '` para abrir o terminal integrado

### Mac/Linux

1. **Terminal:**
   - Pressione `Cmd + Espaço` (Mac) ou abra o Terminal
   - Navegue até a pasta do projeto

## 🔧 Configurações Importantes

### 1. Editar Número do WhatsApp

**Arquivo:** `components/WhatsAppFloat.tsx`

**Linha 6:** Procure por:
```typescript
const whatsappNumber = '5511999999999'
```

**Substitua** `5511999999999` pelo seu número no formato:
- Código do país (55 para Brasil)
- DDD (sem o zero)
- Número completo

**Exemplo:** Se seu WhatsApp é (11) 98765-4321, ficaria: `5511987654321`

### 2. Editar E-mail de Contato

**Arquivos para editar:**
- `components/Footer.tsx` (linha ~110)
- `components/sections/ContactInfo.tsx` (linha ~26)

**Procure por:** `contato@webworld.com.br` e substitua pelo seu e-mail.

### 3. Personalizar Textos e Preços

Todos os textos podem ser editados nos arquivos em `components/sections/`:

- **Preços:** `components/sections/ServicesPreview.tsx` e `ServicesDetail.tsx`
- **Textos da Home:** `components/sections/Hero.tsx`
- **Sobre a empresa:** `components/sections/AboutHero.tsx`

## 📁 Estrutura do Projeto

```
empresa/
├── app/                    # Páginas do site
│   ├── layout.tsx          # Layout principal (cabeçalho/rodapé)
│   ├── page.tsx            # Página inicial (/)
│   ├── sobre/              # Página Sobre (/sobre)
│   ├── servicos/           # Página Serviços (/servicos)
│   ├── portfolio/          # Página Portfólio (/portfolio)
│   └── contato/            # Página Contato (/contato)
├── components/             # Componentes reutilizáveis
│   ├── Header.tsx          # Cabeçalho do site
│   ├── Footer.tsx          # Rodapé do site
│   ├── WhatsAppFloat.tsx   # Botão flutuante do WhatsApp
│   └── sections/           # Seções das páginas
│       ├── Hero.tsx        # Hero da página inicial
│       ├── ServicesPreview.tsx
│       └── ...
├── package.json            # Dependências do projeto
├── tailwind.config.js      # Configuração de cores/estilos
└── README.md              # Este arquivo
```

## 🎨 Personalizar Cores

**Arquivo:** `tailwind.config.js`

Procure pela seção `colors` e altere as cores conforme sua marca:

```javascript
colors: {
  primary: {
    300: '#5ef0c8',  // Cor principal (verde água)
    400: '#2dd4bf',
    // ...
  },
}
```

## 📱 Páginas Disponíveis

- **/** - Página inicial (Home)
- **/sobre** - Sobre a WebWorld
- **/servicos** - Detalhes dos serviços
- **/portfolio** - Portfólio de projetos
- **/contato** - Formulário de contato

## 🛠️ Comandos Úteis

### Desenvolvimento

```bash
npm run dev
```
Inicia o servidor de desenvolvimento. O site atualiza automaticamente quando você salva arquivos.

### Build de Produção

```bash
npm run build
```
Cria uma versão otimizada do site para colocar no ar.

### Executar Build de Produção

```bash
npm start
```
Executa a versão de produção localmente (após `npm run build`).

### Verificar Erros

```bash
npm run lint
```
Verifica se há erros no código.

## 🚀 Colocar o Site no Ar (Deploy)

### Opção 1: Vercel (Recomendado - Grátis)

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em "Add New Project"
4. Conecte seu repositório GitHub (ou faça upload da pasta)
5. A Vercel detecta automaticamente que é Next.js
6. Clique em "Deploy"
7. Pronto! Seu site estará no ar em poucos minutos

### Opção 2: Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta do projeto para a área de deploy
3. Ou conecte com GitHub para deploy automático

### Opção 3: Hospedagem Tradicional

1. Execute `npm run build`
2. A pasta `.next` será criada
3. Faça upload da pasta `.next` e dos arquivos estáticos para seu servidor

## 📱 Responsividade Mobile

O site foi desenvolvido com **mobile-first**, ou seja, pensado primeiro para celular. Ele funciona perfeitamente em:

- 📱 Celulares (320px+)
- 📱 Tablets (768px+)
- 💻 Notebooks (1024px+)
- 🖥️ Desktops (1280px+)

## ⚠️ Problemas Comuns

### "npm não é reconhecido"

**Solução:** Instale o Node.js novamente de [nodejs.org](https://nodejs.org/)

### "Porta 3000 já está em uso"

**Solução:** Feche outros programas que usam a porta 3000, ou use:
```bash
npm run dev -- -p 3001
```

### "Erro ao instalar dependências"

**Solução:** 
1. Delete a pasta `node_modules` (se existir)
2. Delete o arquivo `package-lock.json` (se existir)
3. Execute `npm install` novamente

### Site não atualiza após mudanças

**Solução:**
1. Salve o arquivo (Ctrl+S)
2. Verifique se o terminal mostra "compiled successfully"
3. Recarregue a página no navegador (F5)

## 💡 Dicas

- ✨ **Hot Reload:** O site atualiza automaticamente quando você salva arquivos
- 🎨 **Cores:** Use o [Coolors.co](https://coolors.co) para escolher paletas de cores
- 📝 **Textos:** Escreva de forma clara e direta, como se estivesse conversando
- 🖼️ **Imagens:** Use imagens otimizadas (WebP) para carregar mais rápido
- 🔍 **SEO:** Os meta tags já estão configurados no `app/layout.tsx`

## 📞 Precisa de Ajuda?

- Verifique se o Node.js está instalado: `node --version`
- Verifique se está na pasta correta: `cd C:\Users\Usuario\Downloads\empresa`
- Leia as mensagens de erro no terminal - elas geralmente indicam o problema

## 📄 Licença

Este projeto foi criado para uso comercial da WebWorld.

---

**Desenvolvido com ❤️ usando Next.js, TypeScript e Tailwind CSS**
