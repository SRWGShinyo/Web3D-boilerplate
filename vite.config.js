import glsl from 'vite-plugin-glsl'

export default {
    root: '.',
    publicDir: './public/static/',
    base: './',
    plugins: [ glsl()],
    server:
    {
        host:true,
    },
    build:
    {
        outDir: '../dist',
        emptyOutDir:true,
        sourcemap:true
    }
}