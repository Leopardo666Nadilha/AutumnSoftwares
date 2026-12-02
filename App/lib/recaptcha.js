// reCAPTCHA v3 carregado sob demanda. O script do Google (~350 KB) só é
// baixado quando a pessoa começa a preencher o formulário (loadRecaptcha
// no primeiro foco) ou, no máximo, no envio (getRecaptchaToken).

let loadPromise;

export function loadRecaptcha(siteKey) {
    if (window.grecaptcha?.execute) {
        return Promise.resolve(window.grecaptcha);
    }

    if (!loadPromise) {
        loadPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}&hl=pt-BR`;
            script.async = true;
            script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
            script.onerror = () => {
                // Permite tentar de novo no próximo envio (ex.: rede instável)
                loadPromise = undefined;
                script.remove();
                reject(new Error('Falha ao carregar o reCAPTCHA'));
            };
            document.head.appendChild(script);
        });
    }

    return loadPromise;
}

// Gera o token que a API (pages/api/enviarProjeto.js) valida no Google
export async function getRecaptchaToken(siteKey, action) {
    const grecaptcha = await loadRecaptcha(siteKey);
    return grecaptcha.execute(siteKey, { action });
}
