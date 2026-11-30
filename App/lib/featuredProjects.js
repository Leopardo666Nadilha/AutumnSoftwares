import previewPrimeCare from '../public/portfolio-preview-3.jpg';
import previewMotorTributario from '../public/portfolio-preview-4.jpg';
import previewAutumnRunes from '../public/portfolio-preview-5.jpg';

// Projetos em destaque na página inicial, usados pelo showcase do Hero e
// pela seção "Projetos de destaque" (components/PortfolioHighlights.js).
// id: mesmo slug usado em /portfolio#id | focus: object-position do recorte
// 16:10 da imagem | url/domain: site no ar | shortName (opcional): nome
// curto para listas compactas, como o rodapé.
export const FEATURED_PROJECTS = [
    {
        id: 'MotorTributario',
        name: 'Motor Tributário Autumn',
        shortName: 'Motor Tributário',
        category: 'Gestão tributária',
        description: 'Plataforma para emissão e consulta de notas fiscais já no novo modelo da reforma tributária, com aprovação pela SEFAZ. Conta com um dashboard e ferramentas de gestão aprimoradas para o fluxo e controle tributário.',
        tags: ['Reforma tributária', 'Integração SEFAZ', 'Dashboard'],
        url: 'https://fiscal.autumnsoftwares.com',
        domain: 'fiscal.autumnsoftwares.com',
        image: previewMotorTributario,
        focus: 'left top',
    },
    {
        id: 'PrimeCareAI',
        name: 'PrimeCare.AI',
        category: 'Gestão para consultórios médicos',
        description: 'Software gerencial para microclínicas e consultórios médicos. Controle de faturamento e análise de dados, literatura científica integrada com IA e documentação organizada, conectando rotina clínica e gestão em um só sistema.',
        tags: ['Faturamento', 'Análise de dados', 'IA integrada'],
        url: 'https://www.primecareai.com.br',
        domain: 'primecareai.com.br',
        image: previewPrimeCare,
        focus: 'center 20%',
    },
    {
        id: 'AutumnRunes',
        name: 'Autumn Runes',
        category: 'Dashboard de criptoativos Runes',
        description: 'Dashboard para acompanhar os criptoativos do protocolo Runes no Bitcoin, com preço, valor de mercado, volume e gráfico de velas do BTC, conexão de carteira e suporte a múltiplos idiomas. Desenvolvido com Next.js e TypeScript.',
        tags: ['Next.js', 'TypeScript', 'Conexão de carteira'],
        url: 'https://autumn-runes.vercel.app',
        domain: 'autumn-runes.vercel.app',
        image: previewAutumnRunes,
        focus: 'left top',
    },
];
