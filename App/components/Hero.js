import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight, PiArrowUpRight, PiBrowser, PiDeviceMobile, PiGearSix } from 'react-icons/pi';
import ScrollDownIndicator from './ScrollDownIndicator';
import styles from './Hero.module.css';
import mainBg from '../public/main-bg.jpg';
import previewPrimeCare from '../public/portfolio-preview-3.jpg';
import previewMotorTributario from '../public/portfolio-preview-4.jpg';
import previewAutumnRunes from '../public/portfolio-preview-5.jpg';

// Telas de projetos reais exibidas à direita do texto. Cada janela leva ao
// site do projeto (url) em nova guia. A posição de cada janela (position)
// vem do CSS; focus é o object-position do recorte da imagem.
const SHOWCASE = [
    { id: 'MotorTributario', title: 'Motor Tributário Autumn', url: 'https://fiscal.autumnsoftwares.com', domain: 'fiscal.autumnsoftwares.com', image: previewMotorTributario, position: 'main', focus: 'left top' },
    { id: 'PrimeCareAI', title: 'PrimeCare.AI', url: 'https://www.primecareai.com.br', domain: 'primecareai.com.br', image: previewPrimeCare, position: 'top', focus: 'center 20%' },
    { id: 'AutumnRunes', title: 'Autumn Runes', url: 'https://autumn-runes.vercel.app', domain: 'autumn-runes.vercel.app', image: previewAutumnRunes, position: 'bottom', focus: 'left top' },
];

// Folhas que caem pelo hero. Valores fixos (e não Math.random) para o HTML
// do servidor e do navegador serem idênticos na hidratação.
// left: posição horizontal (%), size: px, fall/sway: duração (s),
// delay: negativo para já começarem no meio da queda, tone: índice de cor.
const LEAVES = [
    { left: 6, size: 28, fall: 14, sway: 3.2, delay: -2, tone: 0 },
    { left: 18, size: 20, fall: 18, sway: 4.1, delay: -9, tone: 1 },
    { left: 31, size: 24, fall: 16, sway: 3.6, delay: -5, tone: 2 },
    { left: 47, size: 18, fall: 20, sway: 4.6, delay: -13, tone: 0 },
    { left: 58, size: 26, fall: 15, sway: 3.4, delay: -7, tone: 1 },
    { left: 69, size: 21, fall: 19, sway: 4.3, delay: -1, tone: 2 },
    { left: 79, size: 30, fall: 13, sway: 3, delay: -10, tone: 0 },
    { left: 88, size: 19, fall: 17, sway: 3.9, delay: -4, tone: 1 },
    { left: 95, size: 23, fall: 21, sway: 4.8, delay: -15, tone: 2 },
];

const SERVICES = [
    { icon: PiBrowser, label: 'Aplicações web' },
    { icon: PiDeviceMobile, label: 'Apps mobile' },
    { icon: PiGearSix, label: 'Automações' },
];

const SHOT_POSITION_CLASS = {
    main: styles.shotMain,
    top: styles.shotTop,
    bottom: styles.shotBottom,
};

// Cada palavra do título entra com um pequeno atraso (--i) em relação à anterior.
const Word = ({ children, index }) => (
    <span className={styles.word} style={{ '--i': index }}>{children}</span>
);

export default function Hero() {
    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.media}>
                <div className={styles.mediaZoom}>
                    <Image
                        src={mainBg}
                        alt=""
                        fill
                        sizes="100vw"
                        quality={75}
                        placeholder="blur"
                        preload
                        className={styles.image}
                    />
                </div>
            </div>
            <div className={styles.overlay} aria-hidden="true" />

            <div className={styles.leaves} aria-hidden="true">
                {LEAVES.map((leaf, index) => (
                    <span
                        key={index}
                        className={styles.leaf}
                        style={{
                            '--left': `${leaf.left}%`,
                            '--size': `${leaf.size}px`,
                            '--fall': `${leaf.fall}s`,
                            '--sway': `${leaf.sway}s`,
                            '--delay': `${leaf.delay}s`,
                        }}
                    >
                        <svg className={`${styles.leafShape} ${styles[`tone${leaf.tone}`]}`} viewBox="0 0 24 24">
                            <path d="M12 1.5c4.6 3.4 7 7.4 7 11.6 0 4.4-3.1 7.4-7 7.4s-7-3-7-7.4c0-4.2 2.4-8.2 7-11.6Z" />
                            <path className={styles.leafVein} d="M12 4v18.5" />
                        </svg>
                    </span>
                ))}
            </div>

            <div className={styles.inner}>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>
                        <span className={styles.eyebrowDot} aria-hidden="true" />
                        Software sob medida, do zero à entrega
                    </p>

                    <h1 id="hero-title" className={styles.title}>
                        <Word index={0}>Suas</Word>{' '}
                        <Word index={1}>ideias</Word>{' '}
                        <span className={`${styles.word} ${styles.highlightWord}`} style={{ '--i': 2 }}>
                            <em className={styles.highlight}>amadurecidas</em>
                            <svg className={styles.underline} viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M3 11.5C60 4.5 140 2.5 297 9" />
                            </svg>
                        </span>{' '}
                        <Word index={3}>em</Word>{' '}
                        <Word index={4}>software.</Word>
                    </h1>

                    <p className={styles.subtitle}>
                        Aplicações web, apps mobile e automações feitas sob medida para o seu negócio, com processo transparente do início ao fim.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/solicitacao" className={styles.ctaPrimary}>
                            Solicitar projeto
                            <PiArrowRight className={styles.ctaArrow} aria-hidden="true" />
                        </Link>
                        <Link href="/portfolio" className={styles.ctaSecondary}>
                            Conheça nosso portfólio
                        </Link>
                    </div>

                    <ul className={styles.services} aria-label="Serviços">
                        {SERVICES.map(({ icon: Icon, label }) => (
                            <li key={label} className={styles.service}>
                                <Icon className={styles.serviceIcon} aria-hidden="true" />
                                {label}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.showcase}>
                    <div className={styles.showcaseStage}>
                        {SHOWCASE.map((project, index) => (
                            <a
                                key={project.id}
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.shot} ${SHOT_POSITION_CLASS[project.position]}`}
                                style={{ '--n': index }}
                                aria-label={`Ver ${project.title} ao vivo (abre em nova guia)`}
                            >
                                <div className={styles.frame}>
                                    <div className={styles.frameBar} aria-hidden="true">
                                        <span className={styles.frameDots}>
                                            <span /><span /><span />
                                        </span>
                                        <span className={styles.frameUrl}>{project.domain}</span>
                                    </div>
                                    <div className={styles.frameScreen}>
                                        <Image
                                            src={project.image}
                                            alt=""
                                            fill
                                            placeholder="blur"
                                            sizes="(max-width: 1099px) 70vw, 32vw"
                                            className={styles.frameImage}
                                            style={{ objectPosition: project.focus }}
                                        />
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                    <Link href="/portfolio" className={styles.showcaseCaption}>
                        Projetos reais do nosso portfólio
                        <PiArrowUpRight aria-hidden="true" />
                    </Link>
                </div>
            </div>

            <ScrollDownIndicator />
        </section>
    );
}
