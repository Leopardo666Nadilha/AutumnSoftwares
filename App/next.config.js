/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // AVIF primeiro (cerca de metade do tamanho do WebP nas fotos do
        // site, ex.: o fundo do hero); WebP para navegadores sem suporte.
        // A primeira conversão de cada tamanho é mais lenta, depois fica em cache.
        formats: ['image/avif', 'image/webp'],
    },
};

module.exports = nextConfig;
