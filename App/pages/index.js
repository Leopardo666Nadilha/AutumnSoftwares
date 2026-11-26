import Head from 'next/head';
import useFadeIn from '../lib/useFadeIn';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Process from '../components/Process';
import PortfolioHighlights from '../components/PortfolioHighlights';
import Link from 'next/link';
import styles from '../styles/Home.module.css';
import { SITE_URL } from '../lib/siteConfig';
import portfolioPreview3 from '../public/portfolio-preview-3.jpg';
import portfolioPreview4 from '../public/portfolio-preview-4.jpg';
import portfolioPreview5 from '../public/portfolio-preview-5.jpg';

// Dados dos projetos para a prévia
const portfolioData = [
    {
        id: 'MotorTributario',
        title: 'Motor Tributário Autumn',
        description: 'Plataforma para emissão e consulta de notas fiscais já no novo modelo da reforma tributária, com aprovação pela SEFAZ. Conta com um dashboard e ferramentas de gestão aprimoradas para o fluxo e controle tributário.',
        image: portfolioPreview4,
    },
    {
        id: 'PrimeCareAI',
        title: 'PrimeCare.AI: gestão para consultórios médicos',
        description: 'Software gerencial para microclínicas e consultórios médicos. Controle de faturamento e análise de dados, literatura científica integrada com IA e documentação organizada, conectando rotina clínica e gestão em um só sistema.',
        image: portfolioPreview3,
    },
    {
        id: 'AutumnRunes',
        title: 'Autumn Runes: dashboard de criptoativos Runes',
        description: 'Dashboard para acompanhar os criptoativos do protocolo Runes no Bitcoin, com preço, valor de mercado, volume e gráfico de velas do BTC, conexão de carteira e suporte a múltiplos idiomas. Desenvolvido com Next.js e TypeScript.',
        image: portfolioPreview5,
    }
];

export default function HomePage() {
    useFadeIn();

    return (
        <>
            <Head>
                <title>Autumn Softwares | Software sob medida, do zero à entrega</title>
                <meta name="description" content="Desenvolvimento de software sob demanda: aplicações web, mobile e automações personalizadas, com processo transparente do início ao fim." />
                <meta property="og:title" content="Autumn Softwares | Software sob medida" />
                <meta property="og:description" content="Transformamos ideias em soluções digitais robustas e personalizadas." />
                <meta property="og:url" content={SITE_URL} />
                <link rel="canonical" href={SITE_URL} />
            </Head>
            <Hero />

            <Benefits />
            <Process />
            <PortfolioHighlights projects={portfolioData} />
            <section className={`${styles.serviceOffer} fade-in-section`}>
                <h2 className={styles.titleSectionOffer}>Pronto para tirar o seu projeto do papel?</h2>
                <p className={styles.subtitleSectionOffer}>Vamos cultivar juntos uma solução que transforme o seu negócio.</p>
                <Link href="/solicitacao" className={styles.solicitacaoCta}>Iniciar projeto</Link>
            </section>
        </>
    );
}