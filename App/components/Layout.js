import Head from 'next/head';
import Link from 'next/link';
import ThemeToggleButton from './ThemeToggleButton';
import { PiArrowRight, PiArrowUp, PiArrowUpRight, PiEnvelopeSimple, PiMapPin, PiWhatsappLogo } from 'react-icons/pi';
import { useRouter } from 'next/router';
import styles from './Layout.module.css';
import typography from '../styles/shared/typography.module.css';
import { SITE_NAME, DEFAULT_OG_IMAGE, STRUCTURED_DATA, CONTACT } from '../lib/siteConfig';
import { FEATURED_PROJECTS } from '../lib/featuredProjects';

const NAV_LINKS = [
    { href: '/', label: 'Início' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/portfolio', label: 'Portfólio' },
];

const Header = () => {
    const router = useRouter(); // Hook para obter a rota atual

    return (
        <header className={styles.mainHeader}>
            <nav className={styles.brandRow}>
                <Link href="/" className={styles.titleFull}><strong className={typography.titleHeader}>Autumn</strong> Softwares</Link>
                {/* Só aparece abaixo de 480px — sobe pro lado do título pra
                    sobrar espaço e o resto do nav caber numa linha só. */}
                <span className={styles.mobileThemeToggle}>
                    <ThemeToggleButton />
                </span>
            </nav>
            <nav className={styles.mainNav}>
                <div className={styles.navLinksGroup}>
                    {NAV_LINKS.map(({ href, label }) => {
                        const isActive = router.pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                {label}
                            </Link>
                        );
                    })}
                </div>
                <div className={styles.navActionsGroup}>
                    <Link href="/solicitacao" className={styles.ctaLink}>Solicitar Projeto</Link>
                    <span className={styles.desktopThemeToggle}>
                        <ThemeToggleButton />
                    </span>
                </div>
            </nav>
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