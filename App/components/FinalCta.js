import Link from 'next/link';
import { PiArrowRight, PiWhatsappLogo } from 'react-icons/pi';
import { CONTACT } from '../lib/siteConfig';
import styles from './FinalCta.module.css';

// Folhas que flutuam no card. Valores fixos para o HTML do servidor e do
// navegador baterem. x/y: posição (%), size: px, rot: inclinação (graus),
// dur/delay: tempo da flutuação (s), tone: índice de cor.
const LEAVES = [
    { x: 7, y: 18, size: 30, rot: -24, dur: 7, delay: 0, tone: 0 },
    { x: 14, y: 72, size: 20, rot: 38, dur: 8.5, delay: -3, tone: 1 },
    { x: 86, y: 22, size: 24, rot: 52, dur: 7.8, delay: -1.5, tone: 1 },
    { x: 91, y: 68, size: 34, rot: -12, dur: 9, delay: -4.5, tone: 0 },
];

export default function FinalCta() {
    return (
        <section className={styles.section} aria-labelledby="final-cta-title">
            <div className={`${styles.card} fade-in-section`}>
                <div className={styles.backdrop} aria-hidden="true">
                    <span className={`${styles.blob} ${styles.blobGold}`} />
                    <span className={`${styles.blob} ${styles.blobTerracotta}`} />
                    <span className={styles.grid} />
                    {LEAVES.map((leaf) => (
                        <svg
                            key={`${leaf.x}-${leaf.y}`}
                            className={`${styles.leaf} ${styles[`tone${leaf.tone}`]}`}
                            viewBox="0 0 24 24"
                            style={{
                                '--x': `${leaf.x}%`,
                                '--y': `${leaf.y}%`,
                                '--size': `${leaf.size}px`,
                                '--rot': `${leaf.rot}deg`,
                                '--dur': `${leaf.dur}s`,
                                '--delay': `${leaf.delay}s`,
                            }}
                        >
                            <path d="M12 1.5c4.6 3.4 7 7.4 7 11.6 0 4.4-3.1 7.4-7 7.4s-7-3-7-7.4c0-4.2 2.4-8.2 7-11.6Z" />
                            <path className={styles.leafVein} d="M12 4v18.5" />
                        </svg>
                    ))}
                </div>

                <p className={styles.eyebrow}>Vamos conversar</p>
                <h2 id="final-cta-title" className={styles.title}>
                    Pronto para tirar o seu projeto <em className={styles.accent}>do papel?</em>
                </h2>
                <p className={styles.subtitle}>
                    Vamos cultivar juntos uma solução que transforme o seu negócio.
                </p>

                <div className={styles.actions}>
                    <Link href="/solicitacao" className={styles.primary}>
                        Iniciar projeto
                        <PiArrowRight className={styles.primaryIcon} aria-hidden="true" />
                    </Link>
                    <a
                        href={CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondary}
                        aria-label={`Falar no WhatsApp: ${CONTACT.phone} (abre em nova guia)`}
                    >
                        <PiWhatsappLogo aria-hidden="true" />
                        Falar no WhatsApp
                    </a>
                </div>

                <p className={styles.note}>
                    ou escreva para <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </p>
            </div>
        </section>
    );
}
