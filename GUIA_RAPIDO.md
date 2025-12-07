# 🚀 Guia Rápido de Início

## ✅ Status Atual

- ✅ Node.js instalado (v24.11.0)
- ✅ Dependências instaladas
- ✅ Servidor iniciado

## 🌐 Acessar o Site

O site está rodando em: **http://localhost:3000**

Abra seu navegador e acesse essa URL para ver o site funcionando!

## 📝 Próximos Passos Importantes

### 1. Editar Número do WhatsApp

**Arquivo:** `components/WhatsAppFloat.tsx`

Procure a linha:
```typescript
const whatsappNumber = '5511999999999'
```

Substitua pelo seu número no formato: `5511999999999` (código do país + DDD + número)

### 2. Personalizar Informações

**E-mail de contato:**
- Arquivo: `components/Footer.tsx` e `components/sections/ContactInfo.tsx`
- Procure por: `contato@fabricaagil.com.br`

**Preços e serviços:**
- Arquivo: `components/sections/ServicesPreview.tsx` e `components/sections/ServicesDetail.tsx`

### 3. Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Criar build de produção
npm run build

# Executar build de produção
npm start

# Verificar erros de código
npm run lint
```

## 🎨 Personalizar Cores

Edite `tailwind.config.js` para alterar as cores do tema.

## 📱 Páginas Disponíveis

- **/** - Página inicial
- **/sobre** - Sobre a empresa
- **/servicos** - Serviços detalhados
- **/portfolio** - Portfólio de projetos
- **/contato** - Formulário de contato

## 🚀 Deploy (Quando Pronto)

### Opção 1: Vercel (Recomendado - Grátis)

1. Acesse [vercel.com](https://vercel.com)
2. Conecte seu repositório GitHub
3. Deploy automático!

### Opção 2: Outros Provedores

```bash
npm run build
npm start
```

## ⚠️ Importante

- O servidor está rodando em **background**
- Para parar: Pressione `Ctrl+C` no terminal
- Todas as alterações são atualizadas automaticamente (hot reload)

## 🆘 Precisa de Ajuda?

- Leia o `README.md` para mais detalhes
- Verifique os arquivos em `components/` para personalizar
- Todos os textos podem ser editados diretamente nos componentes

---

**Pronto! Seu site está no ar! 🎉**

