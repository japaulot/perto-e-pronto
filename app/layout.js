import './globals.css';

export const metadata = {
    title: 'Perto e Pronto — Restaurante',
    description: 'Comida caseira no Centro. Consulte o cardápio e reserve sua mesa.',
    icons: { icon: '/imagens/logo.png' },
};

export default function layout({ children }) {
    return <html lang="pt-BR" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
