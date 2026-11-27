import { PiCompass, PiClock, PiCode } from 'react-icons/pi';
import heading from '../styles/shared/sectionHeading.module.css';
import styles from './Benefits.module.css';

const BENEFITS = [
    {
        icon: PiCompass,
        title: 'Maturidade técnica',
        text: 'Antes da primeira linha de código, mergulhamos no seu negócio. Entendemos seu desafio para desenhar a arquitetura exata que sua operação precisa.',
        tags: ['Imersão no negócio', 'Arquitetura sob medida'],
    },
    {
        icon: PiClock,
        title: 'Entrega pontual',
        text: 'Prazos definidos e cumpridos. Como os ciclos do outono, nossas entregas são previsíveis e transparentes.',
        tags: ['Prazos definidos', 'Entregas previsíveis'],
    },
    {
        icon: PiCode,
        title: 'Código limpo',
        text: 'Cada linha de código é escrita pensando em manutenibilidade e performance a longo prazo.',
        tags: ['Manutenibilidade', 'Performance'],
    },
];

// Atualiza a posição do brilho que segue o mouse dentro do card. Escreve
// direto nas variáveis CSS do elemento para não re-renderizar o React.
const handleSpotlight = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

export default function Benefits() {
    return (
        // id usado como destino do indicador de rolagem do hero
        <section id="next-section" className={styles.section} aria-labelledby="benefits-title">
            <div className={styles.glow} aria-hidden="true" />

            <div className={styles.container}>
                <header className={`${styles.header} fade-in-section`}>
                    <div>
                        <p className={heading.eyebrow}>Por que a Autumn</p>
                        <h2 id="benefits-title" className={heading.title}>
                            A precisão do <em className={heading.accent}>software sob demanda</em>
                        </h2>
                    </div>
                    <p className={`${heading.subtitle} ${styles.subtitle}`}>
                        Nosso processo é focado em transparência, excelência técnica e resultados reais.
                    </p>
                </header>

                <ul className={styles.grid}>
                    {BENEFITS.map(({ icon: Icon, title, text, tags }, index) => (
                        // O fade-in fica no <li> e o hover no card, para os dois
                        // transforms não se sobrescreverem.
                        <li
                            key={title}
                            className="fade-in-section"
                            style={{ transitionDelay: `${index * 120}ms` }}
                        >
                            <article className={styles.card} onMouseMove={handleSpotlight}>
                                <div className={styles.cardTop}>
                                    <span className={styles.iconTile}>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <span className={styles.number} aria-hidden="true">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>
                                <h3 className={styles.cardTitle}>{title}</h3>
                                <p className={styles.cardText}>{text}</p>
                                <ul className={styles.tags}>
                                    {tags.map((tag) => (
                                        <li key={tag} className={styles.tag}>{tag}</li>
                                    ))}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
