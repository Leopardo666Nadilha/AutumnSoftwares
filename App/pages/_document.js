import { Html, Head, Main, NextScript } from 'next/document';

// Sem JavaScript, o hook useFadeIn nunca adiciona "is-visible" e as seções
// com .fade-in-section (styles/globals.css) ficariam invisíveis para sempre.
const NO_JS_STYLES = '.fade-in-section{opacity:1;transform:none}';

export default function Document() {
    return (
        <Html lang="pt-BR" data-scroll-behavior="smooth">
            <Head>
                <noscript>
                    <style dangerouslySetInnerHTML={{ __html: NO_JS_STYLES }} />
                </noscript>
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
