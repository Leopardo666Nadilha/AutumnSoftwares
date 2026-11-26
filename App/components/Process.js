import { PiPlant, PiTree } from 'react-icons/pi';
import { RiDoubleQuotesR } from 'react-icons/ri';
import styles from './Process.module.css';

const PHASES = [
    {
        phase: 'Fase 1',
        title: 'Estratégia e Descoberta',
        quote: 'Iniciamos com uma imersão profunda no seu desafio. Não pulamos para o código antes de mapear a estratégia e a arquitetura ideal para o seu sucesso.',
        note: 'O alicerce de todo projeto.',
        icon: PiPlant,
    },
    {
        phase: 'Fase 2',
        title: 'Desenvolvimento e Colaboração',
        quote: 'Desenvolvimento ágil com ciclos curtos e entregas previsíveis. Você vê o progresso, valida as etapas e tem total visibilidade do produto do início ao fim.',
        note: 'Transparência e qualidade em primeiro lugar.',
        icon: PiTree,
    },
];

// Paisagem de fundo desenhada em SVG/CSS no lugar da antiga imagem
// section-bg.jpg: céu em degradê (CSS), sol, estrelas, colinas, folhas e
// ramos. Valores fixos para o HTML do servidor e do navegador baterem.
// x/y: posição (%), size: px, delay: atraso do brilho (s).
const STARS = [
    { x: 14, y: 30, size: 12, delay: 0 },
    { x: 24, y: 12, size: 8, delay: 1.4 },
    { x: 38, y: 22, size: 10, delay: 2.6 },
    { x: 55, y: 9, size: 9, delay: 0.8 },
    { x: 66, y: 27, size: 12, delay: 2 },
    { x: 78, y: 14, size: 8, delay: 3.1 },
    { x: 89, y: 32, size: 11, delay: 1.1 },
    { x: 47, y: 38, size: 7, delay: 3.6 },
];

// Camadas de colina, da mais distante para a mais próxima. Cada uma sobe
// numa velocidade diferente durante a rolagem (parallax, ver o CSS). Os
// caminhos descem até y=800, o dobro do viewBox: essa "saia" fica abaixo
// da área visível e cobre o vão enquanto a colina está deslocada para baixo.
const HILLS = [
    { className: 'hillBack', d: 'M0 150C260 60 470 210 760 150S1240 40 1440 80V800H0Z' },
    { className: 'hillMid', d: 'M0 230C230 170 430 280 700 240S1190 150 1440 190V800H0Z' },
    { className: 'hillFront', d: 'M0 285C270 245 500 325 780 295S1260 285 1440 260V800H0Z' },
];

// Folhinhas de um ramo: [x, y, rotação]. Alternam entre os dois lados do caule.
const SPRIG_LEAVES = [
    [20, 100, -30], [20, 92, 210],
    [21, 78, -35], [21, 70, 212],
    [22.5, 56, -38], [23, 48, 215],
    [25, 34, -42], [25.5, 26, 218],
];

const MapleLeaf = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100">
        <path
            className={styles.mapleBody}
            d="M50 2 57 20 68 14 65 38 85 28 81 41 97 42 86 55 91 62 68 64 71 77 53 70 51 98H49L47 70 29 77 32 64 9 62 14 55 3 42 19 41 15 28 35 38 32 14 43 20Z"
        />
        <path className={styles.mapleVein} d="M50 96V8M50 70 84 32M50 70 16 32M50 70 88 60M50 70 12 60" />
    </svg>
);

const Sprig = ({ className }) => (
    <svg className={className} viewBox="0 0 40 120">
        <path className={styles.sprigStem} d="M20 118C18 90 22 60 28 6" />
        {SPRIG_LEAVES.map(([x, y, angle]) => (
            <path
                key={`${x}-${y}`}
                className={styles.sprigLeaf}
                d="M0 0C4-5 11-5 14 0 11 5 4 5 0 0Z"
                transform={`translate(${x} ${y}) rotate(${angle})`}
            />
        ))}
        <circle className={styles.sprigBud} cx="28" cy="6" r="2.5" />
    </svg>
);

export default function Process() {
    return (
        <section className={styles.section} aria-labelledby="process-title">
            <div className={styles.scene} aria-hidden="true">
                <span className={styles.sun} />
                {STARS.map((star) => (
                    <span
                        key={`${star.x}-${star.y}`}
                        className={styles.star}
                        style={{
                            '--x': `${star.x}%`,
                            '--y': `${star.y}%`,
                            '--size': `${star.size}px`,
                            '--delay': `${star.delay}s`,
                        }}
                    />
                ))}
                <div className={styles.hills}>
                    {HILLS.map((hill) => (
                        <svg key={hill.className} className={`${styles.hill} ${styles[hill.className]}`} viewBox="0 0 1440 400" preserveAspectRatio="none">
                            <path d={hill.d} />
                        </svg>
                    ))}
                </div>
                <Sprig className={`${styles.sprig} ${styles.sprigLeft}`} />
                <MapleLeaf className={`${styles.maple} ${styles.mapleLeft}`} />
                <Sprig className={`${styles.sprig} ${styles.sprigRight}`} />
                <MapleLeaf className={`${styles.maple} ${styles.mapleRight}`} />
                <MapleLeaf className={`${styles.maple} ${styles.mapleRightSmall}`} />
            </div>

            <div className={styles.container}>
                <header className={`${styles.header} fade-in-section`}>
                    <p className={styles.eyebrow}>Nosso processo</p>
                    <h2 id="process-title" className={styles.title}>
                        Como <em className={styles.accent}>cultivamos</em> seu software
                    </h2>
                    <p className={styles.subtitle}>
                        Do primeiro mapeamento à entrega, cada etapa é feita com cuidado e em parceria com você.
                    </p>
                </header>

                <ol className={styles.steps}>
                    {PHASES.map(({ phase, title, quote, note, icon: Icon }, index) => (
                        // O fade-in fica no <li> e o hover no card, para os dois
                        // transforms não se sobrescreverem.
                        <li
                            key={phase}
                            className="fade-in-section"
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <article className={styles.card}>
                                <div className={styles.cardHead}>
                                    <span className={styles.phase}>{phase}</span>
                                    <RiDoubleQuotesR className={styles.quoteIcon} aria-hidden="true" />
                                </div>
                                <h3 className={styles.cardTitle}>{title}</h3>
                                <blockquote className={styles.quote}>
                                    <p>{quote}</p>
                                </blockquote>
                                <p className={styles.note}>
                                    <Icon className={styles.noteIcon} aria-hidden="true" />
                                    {note}
                                </p>
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
