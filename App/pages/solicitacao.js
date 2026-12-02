import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { PiArrowLeft, PiArrowRight, PiCheck, PiEnvelopeSimple, PiPaperPlaneTilt, PiWhatsappLogo } from 'react-icons/pi';
import useFadeIn from '../lib/useFadeIn';
import { getRecaptchaToken, loadRecaptcha } from '../lib/recaptcha';
import { SITE_URL, CONTACT } from '../lib/siteConfig';
import { EMAIL_REGEX } from '../lib/validation';
import heading from '../styles/shared/sectionHeading.module.css';
import styles from '../styles/Solicitacao.module.css';

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

const STEPS = ['Seus dados', 'O desafio', 'Detalhes técnicos', 'Escopo e prazos'];

const SOLUTION_TYPES = [
    { value: 'plataforma-web', label: 'Plataforma web' },
    { value: 'aplicativo-mobile', label: 'Aplicativo mobile' },
    { value: 'web-mobile', label: 'Web + mobile' },
    { value: 'software-desktop', label: 'Software para desktop' },
    { value: 'integracao-sistemas', label: 'Integração de sistemas' },
];

const INTEGRATION_OPTIONS = [
    { value: 'nao', label: 'Não, é um sistema novo' },
    { value: 'sim-1-2', label: 'Sim, 1-2' },
    { value: 'sim-3-mais', label: 'Sim, 3+' },
];

// Nas faixas de investimento e urgência o próprio texto é o valor enviado
// (aparece assim no e-mail da API)
const toOptions = (labels) => labels.map((label) => ({ value: label, label }));

const INVESTMENT_RANGES = toOptions([
    'Até R$ 5.000',
    'R$ 5.000 - R$ 15.000',
    'R$ 15.000 - R$ 30.000',
    'Acima de R$ 30.000',
    'Ainda não tenho um orçamento / Prefiro discutir',
]);

const URGENCY_OPTIONS = toOptions([
    'Muito Urgente (Preciso começar nos próximos 30 dias)',
    'Flexível (Posso começar em 1-3 meses)',
    'Planejamento (Início em 3-6 meses)',
    'Apenas Pesquisando (Sem prazo definido)',
]);

// value é a chave em formData.services (a API traduz para o texto do e-mail)
const SERVICES = [
    { value: 'website', label: 'Desenvolvimento de Website / Landing Page' },
    { value: 'webapp', label: 'Desenvolvimento de Aplicação Web (SaaS, Dashboard)' },
    { value: 'mobile', label: 'Desenvolvimento de Aplicativo Mobile (iOS/Android)' },
    { value: 'automation', label: 'Automação de Processos / Integrações' },
    { value: 'consulting', label: 'Ainda não sei, preciso de consultoria para definir' },
];

const AFTER_SUBMIT = [
    'Analisamos as informações que você enviou.',
    'Entramos em contato para entender os detalhes.',
    'Conversamos sobre os próximos passos do projeto.',
];

// Mensagens por status de resposta da API (pages/api/enviarProjeto.js)
const API_ERRORS = {
    400: 'Alguns dados não foram aceitos. Revise os campos e tente novamente.',
    403: 'A verificação de segurança falhou. Recarregue a página e tente novamente.',
    429: 'Muitas tentativas em pouco tempo. Aguarde um minuto e tente novamente.',
};
const DEFAULT_API_ERROR = 'Ocorreu um erro no servidor. Por favor, tente mais tarde.';
const CONNECTION_ERROR = 'Erro de conexão. Verifique sua internet e tente novamente.';

const INITIAL_FORM = {
    fullName: '',
    company: '',
    email: '',
    phone: '',
    challenge: '',
    solutionType: '',
    integrationNeeded: '',
    investmentRange: '',
    urgency: '',
    services: Object.fromEntries(SERVICES.map(({ value }) => [value, false])),
};

const onlyDigits = (value) => value.replace(/\D/g, '');

// Máscara (00) 0000-0000 para fixo (10 dígitos) e (00) 00000-0000 para
// celular (11 dígitos); o agrupamento se ajusta enquanto a pessoa digita.
function formatPhone(value) {
    const digits = onlyDigits(value).slice(0, 11);
    if (!digits) return '';
    if (digits.length <= 2) return `(${digits}`;

    const ddd = digits.slice(0, 2);
    const number = digits.slice(2);
    if (number.length <= 4) return `(${ddd}) ${number}`;

    const split = number.length <= 8 ? 4 : 5;
    return `(${ddd}) ${number.slice(0, split)}-${number.slice(split)}`;
}

// Lista de opções (rádio ou caixa de seleção) com visual de cartão. O input
// fica escondido mas focável, e o foco aparece no controle desenhado.
function ChoiceList({ type, name, options, isChecked, onChange }) {
    return (
        <div className={styles.options}>
            {options.map(({ value, label }) => (
                <label key={value} className={styles.option}>
                    <input
                        type={type}
                        className={styles.optionInput}
                        name={type === 'radio' ? name : value}
                        value={value}
                        checked={isChecked(value)}
                        onChange={onChange}
                    />
                    <span className={`${styles.optionControl} ${type === 'radio' ? styles.optionRadio : ''}`} aria-hidden="true">
                        {type === 'checkbox' && <PiCheck />}
                    </span>
                    <span className={styles.optionLabel}>{label}</span>
                </label>
            ))}
        </div>
    );
}

function SolicitacaoForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [submissionStatus, setSubmissionStatus] = useState('idle'); // idle | loading | success | error
    const [emailError, setEmailError] = useState('');
    const [apiError, setApiError] = useState('');
    const stepTitleRef = useRef(null);
    const isFirstRender = useRef(true);
    const recaptchaRequested = useRef(false);
    const isLastStep = currentStep === STEPS.length;

    useFadeIn();

    // Ao trocar de etapa, o foco vai para o título da nova etapa: o leitor
    // de tela anuncia onde a pessoa está e o Tab continua a partir dali.
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        stepTitleRef.current?.focus();
    }, [currentStep]);

    // Na tela de sucesso, volta ao topo (o html tem scroll-behavior: smooth)
    useEffect(() => {
        if (submissionStatus === 'success') window.scrollTo({ top: 0 });
    }, [submissionStatus]);

    // Começa a baixar o reCAPTCHA no primeiro foco do formulário, para ele
    // já estar pronto no envio sem pesar para quem só visita a página.
    const preloadRecaptcha = () => {
        if (recaptchaRequested.current) return;
        recaptchaRequested.current = true;
        loadRecaptcha(RECAPTCHA_SITE_KEY).catch(() => {
            recaptchaRequested.current = false; // tenta de novo no envio
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (apiError) setApiError('');
        if (name === 'email' && emailError) setEmailError('');
        setFormData((prev) => ({ ...prev, [name]: name === 'phone' ? formatPhone(value) : value }));
    };

    const handleServiceChange = (e) => {
        const { name, checked } = e.target;
        if (apiError) setApiError('');
        setFormData((prev) => ({ ...prev, services: { ...prev.services, [name]: checked } }));
    };

    const handleEmailBlur = () => {
        setEmailError(formData.email && !EMAIL_REGEX.test(formData.email) ? 'E-mail inválido' : '');
    };

    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return formData.fullName.trim() !== ''
                    && formData.company.trim() !== ''
                    && EMAIL_REGEX.test(formData.email)
                    && onlyDigits(formData.phone).length >= 10;
            case 2:
                return formData.challenge.trim() !== '';
            case 3:
                return formData.solutionType !== '';
            case 4:
                // Faixa de investimento, urgência e ao menos um serviço (ou a consultoria)
                return formData.investmentRange !== ''
                    && formData.urgency !== ''
                    && Object.values(formData.services).some(Boolean);
            default:
                return false;
        }
    };

    const stepValid = isStepValid();

    const goToStep = (step) => setCurrentStep(Math.min(Math.max(step, 1), STEPS.length));

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Enter num campo antes da última etapa só avança
        if (!isLastStep) {
            if (stepValid) goToStep(currentStep + 1);
            return;
        }

        // Ignora cliques repetidos enquanto um envio está em andamento
        if (submissionStatus === 'loading' || !stepValid) return;

        setApiError('');
        setSubmissionStatus('loading');

        try {
            const recaptchaToken = await getRecaptchaToken(RECAPTCHA_SITE_KEY, 'solicitacaoForm');
            const response = await fetch('/api/enviarProjeto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, recaptchaToken }),
            });

            if (response.ok) {
                setSubmissionStatus('success');
                return;
            }

            // A resposta de erro pode nem ser JSON (ex.: erro da plataforma)
            const data = await response.json().catch(() => ({}));
            console.error('Erro retornado pela API:', response.status, data.message);
            setApiError(API_ERRORS[response.status] ?? DEFAULT_API_ERROR);
            setSubmissionStatus('error');
        } catch (error) {
            // Falha de rede: API fora do ar ou reCAPTCHA sem carregar
            console.error('Falha no envio:', error);
            setApiError(CONNECTION_ERROR);
            setSubmissionStatus('error');
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <>
                        <h2 ref={stepTitleRef} tabIndex={-1} className={styles.stepTitle}>Informações para contato</h2>
                        <p className={styles.stepSubtitle}>Precisamos saber quem você é e como podemos te encontrar.</p>
                        <div className={`${styles.fields} ${styles.fieldsTwoColumns}`}>
                            <div className={styles.field}>
                                <label htmlFor="fullName" className={styles.label}>Nome completo *</label>
                                <input type="text" id="fullName" name="fullName" autoComplete="name" className={styles.input} placeholder="Seu nome" value={formData.fullName} onChange={handleChange} required />
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="company" className={styles.label}>Empresa *</label>
                                <input type="text" id="company" name="company" autoComplete="organization" className={styles.input} placeholder="Nome da sua empresa" value={formData.company} onChange={handleChange} required />
                            </div>
                            <div className={`${styles.field} ${emailError ? styles.hasError : ''}`}>
                                <label htmlFor="email" className={styles.label}>E-mail *</label>
                                <input
                                    type="email" id="email" name="email" autoComplete="email" className={styles.input}
                                    placeholder="seuemail@aqui.com" value={formData.email}
                                    onChange={handleChange} onBlur={handleEmailBlur} required
                                    aria-invalid={Boolean(emailError)}
                                    aria-describedby={emailError ? 'email-error' : undefined}
                                />
                                {emailError && <p id="email-error" className={styles.fieldError}>{emailError}</p>}
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="phone" className={styles.label}>Telefone *</label>
                                <input type="tel" id="phone" name="phone" autoComplete="tel-national" inputMode="tel" className={styles.input} placeholder="(00) 00000-0000" value={formData.phone} onChange={handleChange} required maxLength={15} />
                            </div>
                        </div>
                        <p className={styles.note}>* Campos obrigatórios</p>
                    </>
                );
            case 2:
                return (
                    <>
                        <h2 ref={stepTitleRef} tabIndex={-1} className={styles.stepTitle}>O problema ou a ideia</h2>
                        <p className={styles.stepSubtitle}>Precisamos entender seu desafio para propor a melhor solução.</p>
                        <div className={styles.fields}>
                            <div className={styles.field}>
                                <label htmlFor="challenge" className={styles.label}>Seu desafio *</label>
                                <textarea
                                    id="challenge" name="challenge" required
                                    className={`${styles.input} ${styles.textarea}`}
                                    placeholder="Nos ajude a entender seu desafio. Qual é o problema principal e qual é o resultado ideal que você espera alcançar?"
                                    value={formData.challenge} onChange={handleChange}
                                />
                            </div>
                        </div>
                        <p className={styles.note}>* Campo obrigatório</p>
                    </>
                );
            case 3:
                return (
                    <>
                        <h2 ref={stepTitleRef} tabIndex={-1} className={styles.stepTitle}>Requisitos e detalhes técnicos</h2>
                        <p className={styles.stepSubtitle}>Nos ajude a entender a natureza técnica do seu projeto.</p>
                        <div className={styles.fields}>
                            <div className={styles.field}>
                                <label htmlFor="solutionType" className={styles.label}>Tipo de solução *</label>
                                <select id="solutionType" name="solutionType" className={`${styles.input} ${styles.select}`} value={formData.solutionType} onChange={handleChange} required>
                                    <option value="" disabled>Selecione o tipo</option>
                                    {SOLUTION_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                                </select>
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="integrationNeeded" className={styles.label}>Precisa de integração com outros sistemas?</label>
                                <select id="integrationNeeded" name="integrationNeeded" className={`${styles.input} ${styles.select}`} value={formData.integrationNeeded} onChange={handleChange}>
                                    <option value="" disabled>Selecione uma opção</option>
                                    {INTEGRATION_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                                </select>
                            </div>
                        </div>
                        <p className={styles.note}>* Campo obrigatório</p>
                    </>
                );
            case 4:
                return (
                    <>
                        <h2 ref={stepTitleRef} tabIndex={-1} className={styles.stepTitle}>Escopo, prazos e orçamento</h2>
                        <p className={styles.stepSubtitle}>Suas respostas nos ajudam a calibrar nossa proposta inicial.</p>
                        <div className={`${styles.fields} ${styles.fieldsSpaced}`}>
                            <fieldset className={styles.field}>
                                <legend className={styles.label}>Qual é a sua faixa de investimento para este projeto? *</legend>
                                <ChoiceList type="radio" name="investmentRange" options={INVESTMENT_RANGES} isChecked={(value) => formData.investmentRange === value} onChange={handleChange} />
                            </fieldset>
                            <fieldset className={styles.field}>
                                <legend className={styles.label}>Qual é a urgência para este projeto? *</legend>
                                <ChoiceList type="radio" name="urgency" options={URGENCY_OPTIONS} isChecked={(value) => formData.urgency === value} onChange={handleChange} />
                            </fieldset>
                            <fieldset className={styles.field}>
                                <legend className={styles.label}>Quais serviços você já sabe que vai precisar? *</legend>
                                <ChoiceList type="checkbox" options={SERVICES} isChecked={(value) => formData.services[value]} onChange={handleServiceChange} />
                            </fieldset>
                        </div>
                        <p className={styles.note}>* Campos obrigatórios</p>
                    </>
                );
            default:
                return null;
        }
    };

    if (submissionStatus === 'success') {
        return (
            <section className={styles.success}>
                <Head>
                    <title>Solicitação enviada | Autumn Softwares</title>
                </Head>
                <div className={styles.successCard}>
                    <span className={styles.successIcon} aria-hidden="true"><PiCheck /></span>
                    <h1 className={styles.successTitle}>Projeto enviado com sucesso!</h1>
                    <p className={styles.successText}>
                        Obrigado por compartilhar sua ideia conosco. Nossa equipe analisará as informações e entrará em contato em breve para discutir os próximos passos.
                    </p>
                    <div className={styles.successActions}>
                        <Link href="/" className={styles.primaryButton}>Voltar para o início</Link>
                        <Link href="/portfolio" className={styles.secondaryButton}>Ver portfólio</Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <>
            {/* ---------- Cabeçalho ---------- */}
            <section className={styles.header} aria-labelledby="request-title">
                <div className={styles.headerGlow} aria-hidden="true" />
                {/* enter-on-load (só CSS): o topo aparece sem esperar o JS */}
                <div className={`${styles.headerInner} enter-on-load`}>
                    <p className={heading.eyebrow}>Solicitar projeto</p>
                    <h1 id="request-title" className={styles.title}>
                        Vamos cultivar o seu <em className={heading.accent}>próximo projeto?</em>
                    </h1>
                    <p className={styles.subtitle}>
                        Suas respostas nos ajudam a preparar uma análise mais precisa. Após o envio, entraremos em contato para seguir com o projeto.
                    </p>
                </div>
            </section>

            <div className={styles.layout}>
                {/* ---------- Formulário em etapas ---------- */}
                <div className={`${styles.formCard} enter-on-load`} style={{ '--enter-delay': '0.1s' }}>
                    <ol
                        className={styles.steps}
                        style={{ '--count': STEPS.length, '--progress': (currentStep - 1) / (STEPS.length - 1) }}
                        aria-label="Etapas do formulário"
                    >
                        {STEPS.map((label, index) => {
                            const step = index + 1;
                            const stateClass = step === currentStep ? styles.stepActive : step < currentStep ? styles.stepDone : '';
                            return (
                                <li key={label} className={`${styles.step} ${stateClass}`} aria-current={step === currentStep ? 'step' : undefined}>
                                    <span className={styles.stepNumber}>{step}</span>
                                    <span className={styles.stepLabel}>{label}</span>
                                </li>
                            );
                        })}
                    </ol>

                    <form onSubmit={handleSubmit} onFocus={preloadRecaptcha} noValidate>
                        <div key={currentStep} className={styles.stepPanel}>
                            {renderStep()}
                        </div>

                        <div className={styles.navigation}>
                            {currentStep > 1 && (
                                <button type="button" onClick={() => goToStep(currentStep - 1)} className={styles.secondaryButton}>
                                    <PiArrowLeft aria-hidden="true" />
                                    Voltar
                                </button>
                            )}
                            {isLastStep ? (
                                <button type="submit" className={styles.primaryButton} disabled={!stepValid || submissionStatus === 'loading'}>
                                    {submissionStatus === 'loading' ? 'Enviando...' : 'Enviar solicitação'}
                                    <PiPaperPlaneTilt aria-hidden="true" />
                                </button>
                            ) : (
                                <button type="button" onClick={() => goToStep(currentStep + 1)} className={styles.primaryButton} disabled={!stepValid}>
                                    Avançar
                                    <PiArrowRight aria-hidden="true" />
                                </button>
                            )}
                            {apiError && <p className={styles.apiError} role="alert">{apiError}</p>}
                        </div>
                    </form>
                </div>

                {/* ---------- Lateral: próximos passos e contato direto ---------- */}
                <aside className={styles.aside}>
                    <section className={`${styles.asideCard} enter-on-load`} style={{ '--enter-delay': '0.2s' }} aria-labelledby="after-submit-title">
                        <h2 id="after-submit-title" className={styles.asideTitle}>Depois do envio</h2>
                        <ol className={styles.nextSteps}>
                            {AFTER_SUBMIT.map((text, index) => (
                                <li key={text} className={styles.nextStep}>
                                    <span className={styles.nextStepNumber} aria-hidden="true">{index + 1}</span>
                                    {text}
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section className={`${styles.asideCard} enter-on-load`} style={{ '--enter-delay': '0.3s' }} aria-labelledby="direct-contact-title">
                        <h2 id="direct-contact-title" className={styles.asideTitle}>Prefere uma conversa mais direta?</h2>
                        <p className={styles.asideText}>
                            Se o formulário não for o ideal para você, envie um resumo da sua ideia por e-mail ou WhatsApp. Estamos prontos para ouvir.
                        </p>
                        <div className={styles.contactLinks}>
                            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.contactLink} aria-label={`WhatsApp: ${CONTACT.phone} (abre em nova guia)`}>
                                <span className={styles.contactIcon} aria-hidden="true"><PiWhatsappLogo /></span>
                                {CONTACT.phone}
                            </a>
                            <a href={`mailto:${CONTACT.email}`} className={styles.contactLink}>
                                <span className={styles.contactIcon} aria-hidden="true"><PiEnvelopeSimple /></span>
                                {CONTACT.email}
                            </a>
                        </div>
                    </section>
                </aside>
            </div>
        </>
    );
}

export default function SolicitacaoPage() {
    return (
        <>
            <Head>
                <title>Solicitar Projeto | Autumn Softwares</title>
                <meta name="description" content="Conte sobre o seu projeto e receba uma proposta personalizada da Autumn Softwares." />
                <meta property="og:title" content="Solicitar Projeto | Autumn Softwares" />
                <meta property="og:description" content="Vamos cultivar juntos o seu próximo projeto de software." />
                <meta property="og:url" content={`${SITE_URL}/solicitacao`} />
                <link rel="canonical" href={`${SITE_URL}/solicitacao`} />
            </Head>

            {/* Sem a chave pública do reCAPTCHA o envio sempre falharia, então
                avisamos a configuração em vez de mostrar o formulário. */}
            {RECAPTCHA_SITE_KEY ? (
                <SolicitacaoForm />
            ) : (
                <section className={styles.configError}>
                    <h1 className={styles.configErrorTitle}>Erro de configuração</h1>
                    <p>
                        A chave do site Google reCAPTCHA não foi encontrada. Verifique se a variável de ambiente
                        <code className={styles.code}>NEXT_PUBLIC_RECAPTCHA_SITE_KEY</code>
                        está configurada corretamente.
                    </p>
                </section>
            )}
        </>
    );
}
