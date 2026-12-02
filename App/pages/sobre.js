import Image from 'next/image';
import Head from 'next/head';
import { PiHandshake, PiChatCircleDots, PiCrosshair, PiPencilSimpleLine } from 'react-icons/pi';
import FinalCta from '../components/FinalCta';
import useFadeIn from '../lib/useFadeIn';
import { SITE_URL } from '../lib/siteConfig';
import heading from '../styles/shared/sectionHeading.module.css';
import styles from '../styles/Sobre.module.css';
import aboutImage from '../public/about-bg.jpg';

const FACTS = [
    { value: '2025', label: 'Ano de fundação' },
    { value: 'Papanduva/SC', label: 'Nossa base' },
    { value: 'Todo o Brasil', label: 'Atendimento' },
];

const VALUES = [
    {
        icon: PiHandshake,
        title: 'Parceria real',
        text: 'Não somos apenas fornecedores; somos uma extensão da sua equipe. Trabalhamos lado a lado para garantir que a solução reflita sua visão e cultura.',
    },
    {
        icon: PiChatCircleDots,
        title: 'Transparência contínua',
        text: 'Comunicação clara e ciclos de feedback abertos. Você sempre sabe o que está acontecendo e tem visibilidade total do progresso, sem surpresas.',
    },
    {
        icon: PiCrosshair,
        title: 'Foco no valor',
        text: 'Mais do que código, entregamos o resultado que seu negócio precisa. Nosso sucesso é medido pelo impacto real e positivo que o software traz para sua operação.',
    },
];

const JOURNEY = [
    {
        marker: 'Antes de 2025',
        title: 'O primeiro contato',
        paragraphs: [
            'Nossa história não começa oficialmente em 2025, mas sim no entusiasmo do primeiro contato com um computador, no fascínio de ver linhas de código se transformarem em ferramentas funcionais e na busca incessante por entender como a tecnologia poderia resolver problemas reais.',
        ],
    },
    {
        marker: 'A virada',
        title: 'Uma lacuna no mercado',
        paragraphs: [
            'Essa fascinação evoluiu. Percebemos que, no mercado atual, muitas empresas enfrentam desafios complexos que soluções prontas simplesmente não conseguem resolver. Elas não precisam apenas de código; elas precisam de parceiros estratégicos.',
        ],
    },
    {
        marker: '2025',
        title: 'Nasce a Autumn Softwares',
        paragraphs: [
            'A Autumn Softwares nasceu em 2025 exatamente para preencher essa lacuna.',
            'Fundamos esta empresa para unir esse entusiasmo pela inovação tecnológica com a disciplina de um processo focado em resultados. Vemos o fato de sermos novos como nossa maior força: não estamos presos a métodos antigos. Nascemos ágeis, modernos e com um foco absoluto em ouvir, entender e arquitetar a solução exata que o seu negócio precisa para amadurecer e prosperar.',
        ],
    },
];

export default function AboutPage() {
    useFadeIn();

    return (
        <>
            <Head>
                <title>Sobre nós | Autumn Softwares</title>
                <meta name="description" content="Conheça a Autumn Softwares: parceria real, transparência contínua e foco no valor entregue ao seu negócio." />
                <meta property="og:title" content="Sobre a Autumn Softwares" />
                <meta property="og:description" content="Nossa filosofia não é apenas entregar código, mas cultivar uma parceria estratégica com o seu negócio." />
                <meta property="og:url" content={`${SITE_URL}/sobre`} />
                <link rel="canonical" href={`${SITE_URL}/sobre`} />
            </Head>

            {/* ---------- Apresentação ---------- */}
            <section className={styles.intro} aria-labelledby="about-title">
                <div className={styles.introGlow} aria-hidden="true" />
                <div className={styles.introInner}>
                    {/* enter-on-load (só CSS): o topo aparece sem esperar o JS */}
                    <div className={`${styles.introText} enter-on-load`}>
                        <p className={heading.eyebrow}>Sobre a Autumn</p>
                        <h1 id="about-title" className={styles.introTitle}>
                            Amadurecendo ideias desde <em className={heading.accent}>2025</em>
                        </h1>
                        <p className={styles.introSubtitle}>
                            Nossa filosofia não é apenas entregar código, mas cultivar uma parceria estratégica para entender o problema a fundo.
                        </p>
                        <dl className={styles.facts}>
                            {FACTS.map(({ value, label }) => (
                                <div key={label} className={styles.fact}>
                                    <dt className={styles.factLabel}>{label}</dt>
                                    <dd className={styles.factValue}>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <figure className={`${styles.introMedia} enter-on-load`} style={{ '--enter-delay': '0.15s' }}>
                        <div className={styles.imageFrame}>
                            {/* Maior elemento da tela no desktop: carrega na hora e
                                com prioridade alta. sizes faz o navegador baixar só a
                                largura exibida (sem ele, baixava a versão de 3840px). */}
                            <Image
                                src={aboutImage}
                                alt="Pessoa desenhando o fluxo de um sistema em um tablet, com código na tela do computador ao fundo"
                                placeholder="blur"
                                sizes="(max-width: 1024px) 92vw, 600px"
                                loading="eager"
                                fetchPriority="high"
                                className={styles.image}
                            />
                            <div className={styles.imageTint} aria-hidden="true" />
                        </div>
                        <figcaption className={styles.mediaBadge}>
                            <PiPencilSimpleLine aria-hidden="true" />
                            Do esboço ao código
                        </figcaption>
                    </figure>
                </div>
            </section>

            {/* ---------- Valores ---------- */}
            <section className={styles.values} aria-labelledby="values-title">
                <div className={styles.container}>
                    <header className={`${styles.sectionHeader} fade-in-section`}>
                        <p className={heading.eyebrow}>Nossos valores</p>
                        <h2 id="values-title" className={heading.title}>
                            O que guia cada <em className={heading.accent}>parceria</em>
                        </h2>
                    </header>

                    <ul className={styles.valuesGrid}>
                        {VALUES.map(({ icon: Icon, title, text }, index) => (
                            // O fade-in fica no <li> e o hover no card, para os
                            // dois transforms não se sobrescreverem.
                            <li key={title} className="fade-in-section" style={{ transitionDelay: `${index * 120}ms` }}>
                                <article className={styles.value}>
                                    <span className={styles.valueIcon}>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <h3 className={styles.valueTitle}>{title}</h3>
                                    <p className={styles.valueText}>{text}</p>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ---------- Jornada ---------- */}
            <section className={styles.journey} aria-labelledby="journey-title">
                <div className={styles.journeyInner}>
                    <div className={`${styles.journeyAside} fade-in-section`}>
                        <p className={heading.eyebrow}>Nossa história</p>
                        <h2 id="journey-title" className={heading.title}>
                            Nossa <em className={heading.accent}>jornada</em>
                        </h2>
                        <blockquote className={styles.pullQuote}>
                            <p>Mais do que uma empresa, a Autumn Softwares é a materialização de uma paixão.</p>
                        </blockquote>
                    </div>

                    {/* A linha da linha do tempo se preenche com a rolagem e cada
                        marco acende ao passar por ela (ver Sobre.module.css) */}
                    <ol className={styles.timeline}>
                        {JOURNEY.map(({ marker, title, paragraphs }) => (
                            <li key={title} className={`${styles.step} fade-in-section`}>
                                <span className={styles.stepDot} aria-hidden="true" />
                                <p className={styles.stepMarker}>{marker}</p>
                                <h3 className={styles.stepTitle}>{title}</h3>
                                {paragraphs.map((paragraph) => (
                                    <p key={paragraph.slice(0, 24)} className={styles.stepText}>{paragraph}</p>
                                ))}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <FinalCta />
        </>
    );
}
