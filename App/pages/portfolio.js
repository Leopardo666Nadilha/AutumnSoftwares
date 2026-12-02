import { useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { PiArrowUpRight, PiGithubLogo } from 'react-icons/pi';
import FinalCta from '../components/FinalCta';
import useFadeIn from '../lib/useFadeIn';
import { SITE_URL } from '../lib/siteConfig';
import { PROJECTS } from '../lib/projects';
import heading from '../styles/shared/sectionHeading.module.css';
import styles from '../styles/Portfolio.module.css';

// Capa exibida enquanto o projeto não tem print (campo image em lib/projects.js)
const Cover = ({ project }) => (
    <div className={styles.cover} aria-hidden="true">
        <span className={styles.coverName}>{project.name}</span>
        <span className={styles.coverDomain}>{project.domain}</span>
    </div>
);

const Screenshot = ({ project, sizes }) => (
    <Image
        src={project.image}
        alt=""
        fill
        placeholder="blur"
        sizes={sizes}
        className={styles.screenshot}
        style={{ objectPosition: project.focus }}
    />
);

// Janela de navegador (desktop) ou moldura de celular, conforme project.device
const ProjectFrame = ({ project }) => {
    if (project.device === 'phone') {
        return (
            <div className={styles.phone}>
                <span className={styles.phoneNotch} aria-hidden="true" />
                <div className={styles.phoneScreen}>
                    {project.image ? <Screenshot project={project} sizes="280px" /> : <Cover project={project} />}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.browser}>
            <div className={styles.browserBar} aria-hidden="true">
                <span className={styles.browserDots}>
                    <span /><span /><span />
                </span>
                <span className={styles.browserUrl}>{project.domain}</span>
            </div>
            <div className={styles.browserScreen}>
                {project.image
                    ? <Screenshot project={project} sizes="(max-width: 1024px) 92vw, 660px" />
                    : <Cover project={project} />}
            </div>
        </div>
    );
};

export default function PortfolioPage() {
    useFadeIn();

    // Chegando por /portfolio#id (ex.: "Detalhes no portfólio" na página
    // inicial): mostra o projeto na hora, centraliza e destaca a moldura.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        const target = id && document.getElementById(id);
        if (!target) return;

        target.querySelectorAll('.fade-in-section').forEach((el) => el.classList.add('is-visible'));
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add(styles.highlighted);

        const timeout = setTimeout(() => target.classList.remove(styles.highlighted), 1800);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <>
            <Head>
                <title>Portfólio | Autumn Softwares</title>
                <meta name="description" content="Projetos desenvolvidos pela Autumn Softwares: plataformas de gestão, dashboards, sites e aplicativos sob medida, todos no ar." />
                <meta property="og:title" content="Portfólio | Autumn Softwares" />
                <meta property="og:description" content="Conheça os sistemas, dashboards e aplicativos que cultivamos do zero à entrega." />
                <meta property="og:url" content={`${SITE_URL}/portfolio`} />
                <link rel="canonical" href={`${SITE_URL}/portfolio`} />
            </Head>

            {/* ---------- Cabeçalho ---------- */}
            <section className={styles.header} aria-labelledby="portfolio-title">
                <div className={styles.headerGlow} aria-hidden="true" />
                {/* enter-on-load (só CSS): o topo aparece sem esperar o JS */}
                <div className={`${styles.headerInner} enter-on-load`}>
                    <p className={heading.eyebrow}>Portfólio</p>
                    <h1 id="portfolio-title" className={styles.title}>
                        Projetos que <em className={heading.accent}>cultivamos</em>
                    </h1>
                    <p className={styles.subtitle}>
                        Plataformas de gestão, dashboards, sites e aplicativos desenvolvidos do zero. Todos estão no ar: abra, navegue e veja o resultado.
                    </p>

                    {/* Atalhos para cada projeto da página */}
                    <nav className={styles.jumpNav} aria-label="Projetos desta página">
                        {PROJECTS.map(({ id, name, shortName }, index) => (
                            <a key={id} href={`#${id}`} className={styles.jumpLink}>
                                <span className={styles.jumpIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                {shortName ?? name}
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            {/* ---------- Projetos ---------- */}
            <ol className={styles.projects}>
                {PROJECTS.map((project, index) => (
                    <li
                        key={project.id}
                        id={project.id}
                        className={`${styles.project} ${index % 2 ? styles.projectReverse : ''}`}
                    >
                        <div className={styles.media}>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.mediaLink}
                                aria-label={`Abrir o site do ${project.name} (abre em nova guia)`}
                            >
                                <ProjectFrame project={project} />
                            </a>
                        </div>

                        <div className={`${styles.body} fade-in-section`}>
                            {/* Número grande ao fundo, só decorativo */}
                            <span className={styles.bigIndex} aria-hidden="true">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className={styles.category}>{project.category}</p>
                            <h2 className={styles.projectTitle}>{project.name}</h2>
                            <p className={styles.description}>{project.details ?? project.description}</p>
                            <ul className={styles.tags}>
                                {project.tags.map((tag) => (
                                    <li key={tag} className={styles.tag}>{tag}</li>
                                ))}
                            </ul>
                            <div className={styles.actions}>
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.primaryAction}
                                    aria-label={`Ver o site do ${project.name} (abre em nova guia)`}
                                >
                                    Ver site
                                    <PiArrowUpRight aria-hidden="true" />
                                </a>
                                {project.repoUrl && (
                                    <a
                                        href={project.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.secondaryAction}
                                        aria-label={`Ver o código do ${project.name} no GitHub (abre em nova guia)`}
                                    >
                                        <PiGithubLogo aria-hidden="true" />
                                        Código no GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </li>
                ))}
            </ol>

            <FinalCta />
        </>
    );
}
