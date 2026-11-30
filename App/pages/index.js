import Head from 'next/head';
import useFadeIn from '../lib/useFadeIn';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Process from '../components/Process';
import PortfolioHighlights from '../components/PortfolioHighlights';
import FinalCta from '../components/FinalCta';
import { SITE_URL } from '../lib/siteConfig';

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
            <PortfolioHighlights />
            <FinalCta />
        </>
    );
}