import previewPrimeCare from '../public/portfolio-preview-3.jpg';
import previewMotorTributario from '../public/portfolio-preview-4.jpg';
import previewAutumnRunes from '../public/portfolio-preview-5.jpg';
import previewGremio from '../public/portfolio-preview-6.jpg';
import previewAeris from '../public/portfolio-preview-7.jpg';

// Fonte única dos projetos do site. O portfólio (pages/portfolio.js) mostra
// todos; o showcase do Hero, a seção de destaques e o rodapé usam só os
// marcados com featured (FEATURED_PROJECTS).
//
// id: âncora usada em /portfolio#id (não mudar sem atualizar os links)
// shortName (opcional): nome curto para listas compactas, como o rodapé
// description: resumo curto (destaques da página inicial)
// details (opcional): texto completo do portfólio; sem ele, usa description
// url/domain: site no ar | repoUrl (opcional): código no GitHub
// image (opcional): print do projeto; sem ele, o portfólio mostra uma capa
// focus: object-position do recorte da imagem
// device: 'desktop' (janela de navegador) ou 'phone' (moldura de celular)
export const PROJECTS = [
    {
        id: 'MotorTributario',
        name: 'Motor Tributário Autumn',
        shortName: 'Motor Tributário',
        category: 'Gestão tributária',
        featured: true,
        description: 'Plataforma para emissão e consulta de notas fiscais já no novo modelo da reforma tributária, com aprovação pela SEFAZ. Conta com um dashboard e ferramentas de gestão aprimoradas para o fluxo e controle tributário.',
        tags: ['Reforma tributária', 'Integração SEFAZ', 'Dashboard'],
        url: 'https://fiscal.autumnsoftwares.com',
        domain: 'fiscal.autumnsoftwares.com',
        image: previewMotorTributario,
        focus: 'left top',
        device: 'desktop',
    },
    {
        id: 'PrimeCareAI',
        name: 'PrimeCare.AI',
        category: 'Gestão para consultórios médicos',
        featured: true,
        description: 'Software gerencial para microclínicas e consultórios médicos. Controle de faturamento e análise de dados, literatura científica integrada com IA e documentação organizada, conectando rotina clínica e gestão em um só sistema.',
        details: 'Software gerencial para microclínicas e consultórios médicos que conecta rotina clínica e gestão em um só sistema. Cuida da receita do consultório com controle de faturamento e análise de dados, oferece acesso a literatura científica integrada com IA e mantém a documentação clínica organizada para uma atuação criteriosa.',
        tags: ['Faturamento', 'Análise de dados', 'IA integrada'],
        url: 'https://www.primecareai.com.br',
        domain: 'primecareai.com.br',
        image: previewPrimeCare,
        focus: 'center 20%',
        device: 'desktop',
    },
    {
        id: 'AutumnRunes',
        name: 'Autumn Runes',
        category: 'Dashboard de criptoativos Runes',
        featured: true,
        description: 'Dashboard para acompanhar os criptoativos do protocolo Runes no Bitcoin, com preço, valor de mercado, volume e gráfico de velas do BTC, conexão de carteira e suporte a múltiplos idiomas. Desenvolvido com Next.js e TypeScript.',
        details: 'Dashboard para acompanhar os criptoativos do protocolo Runes na rede Bitcoin. Exibe preço, valor de mercado, volume e variação das runas em destaque, gráfico de velas do Bitcoin com dados OHLC em vários períodos e métricas do ecossistema, com conexão de carteira e suporte a múltiplos idiomas. Desenvolvido com Next.js e TypeScript, segue em evolução com funcionalidades de compra e venda a caminho.',
        tags: ['Next.js', 'TypeScript', 'Conexão de carteira'],
        url: 'https://autumn-runes.vercel.app',
        domain: 'autumn-runes.vercel.app',
        repoUrl: 'https://github.com/Leopardo666Nadilha/AutumnRunes',
        image: previewAutumnRunes,
        focus: 'left top',
        device: 'desktop',
    },
    {
        id: 'GremioForcaJovem',
        name: 'Grêmio Força Jovem',
        category: 'Site oficial do grêmio estudantil',
        description: 'Site do Grêmio Força Jovem da escola EEB Alinor Vieira Côrte, desenvolvido com Next.js. Possui um sistema de blog integrado para notícias e eventos com atualização instantânea, além de um sistema HoneyPot para evitar spam de bots.',
        tags: ['Next.js', 'Blog de notícias e eventos', 'Proteção anti-spam'],
        url: 'https://gremio-forca-jovem.vercel.app',
        domain: 'gremio-forca-jovem.vercel.app',
        repoUrl: 'https://github.com/Leopardo666Nadilha/GremioForcaJovem',
        image: previewGremio,
        focus: 'center top',
        device: 'desktop',
    },
    {
        id: 'Aeris',
        name: 'Aeris',
        category: 'Sistema de finanças pessoais',
        description: 'Plataforma PWA para controle das finanças pessoais, desenvolvido com Next.js em uma abordagem mobile-first.',
        tags: ['PWA', 'Mobile-first', 'Next.js'],
        url: 'https://aeris-financial.vercel.app',
        domain: 'aeris-financial.vercel.app',
        repoUrl: 'https://github.com/Leopardo666Nadilha/Aeris',
        image: previewAeris,
        focus: 'center top',
        device: 'phone',
    },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
