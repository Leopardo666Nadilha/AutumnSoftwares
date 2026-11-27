import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight, PiArrowUpRight, PiCaretRight } from 'react-icons/pi';
import { FEATURED_PROJECTS } from '../lib/featuredProjects';
import heading from '../styles/shared/sectionHeading.module.css';
import styles from './PortfolioHighlights.module.css';

// Tempo que cada projeto fica em destaque antes de passar para o próximo.
const AUTOPLAY_MS = 7000;

export default function PortfolioHighlights() {
    const [active, setActive] = useState(0);
    const [autoplay, setAutoplay] = useState(true);
    const [inView, setInView] = useState(false);
    const sectionRef = useRef(null);
    const stageRef = useRef(null);

    // A troca automática só corre com a seção visível na tela.
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.35 }
        );
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const current = FEATURED_PROJECTS[active];

    const showNext = () => setActive((index) => (index + 1) % FEATURED_PROJECTS.length);

    // Escolher um projeto encerra a troca automática.
    const select = (index) => {
        setActive(index);
        setAutoplay(false);
    };

    // Inclinação 3D da janela seguindo o mouse. Escreve direto nas variáveis
    // CSS do palco para não re-renderizar o React a cada movimento.
    const handleTilt = (event) => {
        const stage = stageRef.current;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty('--ry', `${x * 8}deg`);
        stage.style.setProperty('--rx', `${y * -8}deg`);
    };

    const resetTilt = () => {
        stageRef.current.style.setProperty('--rx', '0deg');
        stageRef.current.style.setProperty('--ry', '0deg');
    };

    return (
        <section
            ref={sectionRef}
            className={styles.section}
            data-playing={autoplay && inView}
            aria-labelledby="highlights-title"
        >
            <div className={styles.container}>
                <header className={`${styles.header} fade-in-section`}>
                    <div>
                        <p className={heading.eyebrow}>Portfólio</p>
                        <h2 id="highlights-title" className={heading.title}>
                            Projetos de <em className={heading.accent}>destaque</em>
                        </h2>
                    </div>
                    <p className={`${heading.subtitle} ${styles.subtitle}`}>
                        Estes são alguns dos projetos que cultivamos com dedicação e excelência.
                    </p>
                </header>

                <div className={`${styles.body} fade-in-section`}>
                    <div className={styles.listColumn}>
                        <ol className={styles.list}>
                            {FEATURED_PROJECTS.map((project, index) => {
                                const isActive = index === active;
                                const panelId = `highlight-${project.id}`;

                                return (
                                    <li key={project.id} className={`${styles.item} ${isActive ? styles.itemActive : ''}`}>
                                        <button
                                            type="button"
                                            className={styles.trigger}
                                            aria-expanded={isActive}
                                            aria-controls={panelId}
                                            onClick={() => select(index)}
                                        >
                                            <span className={styles.number} aria-hidden="true">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span className={styles.triggerText}>
                                                <span className={styles.name}>{project.name}</span>
                                                <span className={styles.category}>{project.category}</span>
                                            </span>
                                            <PiCaretRight className={styles.caret} aria-hidden="true" />
                                        </button>

                                        {/* inert tira os links do painel fechado da ordem do Tab */}
                                        <div id={panelId} className={styles.panel} inert={!isActive}>
                                            <div className={styles.panelInner}>
                                                <p className={styles.description}>{project.description}</p>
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
                                                    <Link href={`/portfolio#${project.id}`} className={styles.secondaryAction}>
                                                        Detalhes no portfólio
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Barra de progresso da troca automática: quando a
                                            animação CSS termina, passa para o próximo projeto */}
                                        {autoplay && isActive && (
                                            <span
                                                className={styles.progress}
                                                style={{ '--duration': `${AUTOPLAY_MS}ms` }}
                                                onAnimationEnd={showNext}
                                                aria-hidden="true"
                                            />
                                        )}
                                    </li>
                                );
                            })}
                        </ol>

                        <Link href="/portfolio" className={styles.allLink}>
                            Ver portfólio completo
                            <PiArrowRight className={styles.allLinkIcon} aria-hidden="true" />
                        </Link>
                    </div>

                    <div
                        ref={stageRef}
                        className={styles.stage}
                        onMouseMove={handleTilt}
                        onMouseLeave={resetTilt}
                    >
                        <div className={styles.dots} aria-hidden="true" />
                        <div className={styles.glow} aria-hidden="true" />

                        <a
                            href={current.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.frame}
                            aria-label={`Abrir o site do ${current.name} (abre em nova guia)`}
                        >
                            <div className={styles.frameBar} aria-hidden="true">
                                <span className={styles.frameDots}>
                                    <span /><span /><span />
                                </span>
                                <span key={current.id} className={styles.frameUrl}>{current.domain}</span>
                            </div>
                            <div className={styles.frameScreen}>
                                {FEATURED_PROJECTS.map((project, index) => (
                                    <Image
                                        key={project.id}
                                        src={project.image}
                                        alt=""
                                        fill
                                        placeholder="blur"
                                        sizes="(max-width: 900px) 92vw, 640px"
                                        className={`${styles.shot} ${index === active ? styles.shotActive : ''}`}
                                        style={{ objectPosition: project.focus }}
                                    />
                                ))}
                            </div>
                        </a>

                        <span className={styles.liveBadge} aria-hidden="true">
                            <span className={styles.liveDot} />
                            Projeto no ar
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
