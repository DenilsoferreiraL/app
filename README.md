# Isabella Martins - Portfólio de Cerimonialista

Portfólio profissional e elegante para cerimonialista especializada em organização de casamentos e eventos sociais.

## 🎯 Sobre o Projeto

Este é um site portfolio desenvolvido com Next.js 14, React 18 e Tailwind CSS, criado para apresentar os serviços de cerimonial de forma sofisticada e profissional.

## ✨ Características

- **Design Elegante**: Interface moderna e sofisticada alinhada ao mercado premium de eventos
- **Responsivo**: Totalmente adaptado para dispositivos móveis, tablets e desktops
- **Performance**: Otimizado com Next.js App Router e otimização de imagens
- **SEO**: Meta tags configuradas para melhor indexação
- **Acessibilidade**: Seguindo padrões WCAG AA

## 🛠️ Tecnologias

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **shadcn/ui** (componentes)
- **Lucide React** (ícones)

## 📁 Estrutura do Projeto

```
/app
├── app/
│   ├── page.js              # Página inicial
│   ├── sobre/page.js        # Página sobre
│   ├── servicos/page.js     # Página de serviços
│   ├── portfolio/page.js    # Galeria de eventos
│   ├── contato/page.js      # Formulário de contato
│   ├── privacidade/page.js  # Política de privacidade
│   ├── layout.js            # Layout principal
│   └── globals.css          # Estilos globais
├── components/
│   └── ui/                  # Componentes shadcn/ui
├── lib/
│   └── utils.js             # Utilitários
└── .env.local               # Variáveis de ambiente
```

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd app
```

2. Instale as dependências:
```bash
yarn install
```

3. Configure as variáveis de ambiente:
```bash
# Copie o arquivo .env.local e configure:
WHATSAPP_NUMBER="+5563992922509"
NEXT_PUBLIC_WHATSAPP_NUMBER="+5563992922509"
```

4. Inicie o servidor de desenvolvimento:
```bash
yarn dev
```

5. Acesse no navegador:
```
http://localhost:3000
```

## 📦 Build para Produção

```bash
yarn build
yarn start
```

## 🌐 Deploy na Vercel

Este projeto está pronto para deploy na Vercel:

1. Faça push do código para o GitHub
2. Importe o projeto na Vercel
3. Configure as variáveis de ambiente
4. Deploy automático!

## 🎨 Personalização

### Cores

As cores principais podem ser ajustadas em `tailwind.config.js`:
- `#cbe7fe` - Azul claro (cor primária)
- `#005303` - Verde escuro (destaques)

### Conteúdo

Para personalizar o conteúdo:

1. **Informações pessoais**: Edite os dados em cada página
2. **Imagens**: Substitua as URLs das imagens por suas próprias
3. **Serviços**: Modifique o array `services` em `/app/servicos/page.js`
4. **Portfólio**: Atualize o array `portfolio` em `/app/portfolio/page.js`
5. **Depoimentos**: Edite o array `testimonials` em `/app/page.js`

### WhatsApp

Configure o número do WhatsApp no arquivo `.env.local`:
```
NEXT_PUBLIC_WHATSAPP_NUMBER="+5563992922509"
```

## 📱 Funcionalidades

### Página Inicial
- Hero section impactante
- Seção sobre resumida
- Preview de serviços
- Timeline de processo
- Galeria de portfólio
- Depoimentos de clientes
- Call-to-action

### Página Sobre
- História profissional
- Valores e filosofia
- Conquistas e experiência
- Design elegante com imagens

### Página de Serviços
- 6 serviços principais detalhados
- Serviços adicionais
- Processo de trabalho passo a passo
- Chamada para ação

### Página de Portfólio
- Galeria de eventos com filtros
- Modal com detalhes de cada evento
- Categorias: Casamentos, Social, Corporativo
- Imagens otimizadas

### Página de Contato
- Formulário de contato integrado com WhatsApp
- Informações de contato
- Horário de atendimento
- Integração direta com WhatsApp

### Política de Privacidade
- Conformidade com LGPD
- Informações sobre coleta e uso de dados
- Direitos do usuário

## 🔧 Manutenção

### Atualizar Imagens

As imagens estão hospedadas no Unsplash. Para usar suas próprias imagens:

1. Faça upload das imagens em um serviço de hospedagem
2. Substitua as URLs nos arquivos de página
3. Use o componente `next/image` para otimização automática

### Adicionar Nova Página

1. Crie um novo arquivo em `/app/nova-pagina/page.js`
2. Adicione a navegação nos menus
3. Configure meta tags para SEO

## 📊 Performance

O site está otimizado para:
- Lighthouse Score: 90%+
- Core Web Vitals
- SEO
- Acessibilidade
- Best Practices

## 📄 Licença

Este projeto foi desenvolvido para uso pessoal/comercial.

## 👤 Contato

Isabella Martins
- WhatsApp: +5563992922509
- Email: contato@isabellamartins.com

---

Desenvolvido com ❤️ usando Next.js e Tailwind CSS
