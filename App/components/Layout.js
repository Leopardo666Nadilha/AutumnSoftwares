import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ThemeToggleButton from './ThemeToggleButton';
import { PiArrowRight, PiArrowUp, PiArrowUpRight, PiEnvelopeSimple, PiMapPin, PiWhatsappLogo } from 'react-icons/pi';
import { useRouter } from 'next/router';
import styles from './Layout.module.css';
import { SITE_NAME, DEFAULT_OG_IMAGE, STRUCTURED_DATA, CONTACT } from '../lib/siteConfig';
import { FEATURED_PROJECTS } from '../lib/projects';

const NAV_LINKS = [
    { href: '/', label: 'Início' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/portfolio', label: 'Portfólio' },
];

// No desktop os links e o botão ficam na barra; em telas de até 900px
// viram um painel que abre pelo botão de menu.
const Header = () => {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    // Fecha o menu ao navegar para outra página
    useEffect(() => {
        const closeMenu = () => setMenuOpen(false);
        router.events.on('routeChangeStart', closeMenu);
        return () => router.events.off('routeChangeStart', closeMenu);
    }, [router.events]);

    // Esc fecha o menu aberto
    useEffect(() => {
        if (!menuOpen) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setMenuOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [menuOpen]);

    return (
        <header className={`${styles.header} ${menuOpen ? styles.headerOpen : ''}`}>
            <div className={styles.headerInner}>
                <Link href="/" className={styles.brand}>
                    <strong className={styles.brandAccent}>Autumn</strong> Softwares
                </Link>

                <nav id="main-nav" className={styles.nav} aria-label="Principal">
                    <ul className={styles.navList}>
                        {NAV_LINKS.map(({ href, label }) => {
                            const isActive = router.pathname === href;
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                                        aria-current={isActive ? 'page' : undefined}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <Link
                        href="/solicitacao"
                        className={styles.cta}
                        aria-current={router.pathname === '/solicitacao' ? 'page' : undefined}
                    >
                        Solicitar projeto
                        <PiArrowRight className={styles.ctaIcon} aria-hidden="true" />
                    </Link>
                </nav>

                <div className={styles.headerActions}>
                    <ThemeToggleButton />
                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-expanded={menuOpen}
                        aria-controls="main-nav"
                        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span className={styles.menuIcon} aria-hidden="true">
                            <span /><span /><span />
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
};

const FOOTER_LINKS = [
    { href: '/', label: 'Início' },
    { href: '/sobre', label: 'Sobre nós' },
    { href: '/portfolio', label: 'Portfólio' },
    { href: '/solicitacao', label: 'Solicitar projeto' },
];

const CONTACT_LINKS = [
    { href: CONTACT.whatsappUrl, label: CONTACT.phone, icon: PiWhatsappLogo, external: true, ariaLabel: `WhatsApp: ${CONTACT.phone} (abre em nova guia)` },
    { href: `mailto:${CONTACT.email}`, label: CONTACT.email, icon: PiEnvelopeSimple },
    { href: CONTACT.mapsUrl, label: CONTACT.location, icon: PiMapPin, external: true, ariaLabel: `${CONTACT.location}: ver no mapa (abre em nova guia)` },
];

// O html já tem scroll-behavior: smooth (globals.css)
const scrollToTop = () => window.scrollTo({ top: 0 });

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerInner}>
                <div className={styles.footerTop}>
                    <div className={styles.footerBrand}>
                        <Link href="/" className={styles.footerLogo}>
                            <strong>Autumn</strong> Softwares
                        </Link>
                        <p className={styles.footerTagline}>
                            Amadurecendo ideias em software sob demanda. Transformamos seus desafios de negócio em soluções digitais robustas.
                        </p>
                        <Link href="/solicitacao" className={styles.footerCta}>
                            Solicitar projeto
                            <PiArrowRight aria-hidden="true" />
                        </Link>
                    </div>

                    <nav className={styles.footerNav} aria-label="Rodapé">
                        <div className={styles.footerColumn}>
                            <h2 className={styles.footerHeading}>Navegação</h2>
                            <ul className={styles.footerList}>
                                {FOOTER_LINKS.map(({ href, label }) => (
                                    <li key={href}>
                                        <Link href={href} className={styles.footerLink}>{label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h2 className={styles.footerHeading}>Projetos</h2>
                            <ul className={styles.footerList}>
                                {FEATURED_PROJECTS.map(({ id, name, shortName, url }) => (
                                    <li key={id}>
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`${styles.footerLink} ${styles.projectLink}`}
                                            aria-label={`${name} (abre em nova guia)`}
                                        >
                                            {shortName ?? name}
                                            <PiArrowUpRight className={styles.externalIcon} aria-hidden="true" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h2 className={styles.footerHeading}>Contato</h2>
                            <ul className={styles.footerList}>
                                {CONTACT_LINKS.map(({ href, label, icon: Icon, external, ariaLabel }) => (
                                    <li key={href}>
                                        <a
                                            href={href}
                                            className={styles.footerLink}
                                            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                                            aria-label={ariaLabel}
                                        >
                                            <span className={styles.contactIcon} aria-hidden="true"><Icon /></span>
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>
                </div>

                {/* Assinatura gigante que sobe com a rolagem (ver .wordmark) */}
                <p className={styles.wordmark} aria-hidden="true">Autumn</p>

                <div className={styles.footerBottom}>
                    <p>© {new Date().getFullYear()} Autumn Softwares. Todos os direitos reservados.</p>
                    <button type="button" className={styles.backToTop} onClick={scrollToTop}>
                        Voltar ao topo
                        <PiArrowUp aria-hidden="true" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default function Layout({ children }) {
    return (
        <>
            <Head>
                {/* Defaults — cada página sobrescreve title/description/og:*
                    com o próprio <Head> (o último valor declarado na árvore
                    vence, e o <Head> da página vem depois deste, dentro de
                    {children}). */}
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#D95F43" />
                <title>Autumn Softwares</title>
                <meta name="description" content="Portfólio de projetos da Autumn Softwares" />
                <meta property="og:site_name" content={SITE_NAME} />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="pt_BR" />
                <meta property="og:image" content={DEFAULT_OG_IMAGE} />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="icon" href="/favicon.ico" sizes="48x48" />
                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <script
                    key="structured-data"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
                />
            </Head>
            {/* Link de pular navegação — só fica visível ao receber foco
                (teclado/leitor de tela); ver .skipLink em Layout.module.css */}
            <a href="#main-content" className={styles.skipLink}>Pular para o conteúdo</a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
        </>
    );
}