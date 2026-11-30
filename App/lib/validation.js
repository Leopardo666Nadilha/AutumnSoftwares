// Validações compartilhadas entre o formulário de solicitação
// (pages/solicitacao.js) e a API que envia os e-mails (pages/api/enviarProjeto.js).

// Formato básico de e-mail: algo@dominio.tld, sem espaços nem "@" extras.
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
