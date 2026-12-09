import Formulario from './formulario';

export default async function pagina({ searchParams }) {
    const parametros = await searchParams;
    return <main className="container pagina-login"><a href="/">← Voltar ao site</a><h1>Área do dono</h1>
        {parametros.aviso === 'indisponivel' && <p role="status" className="erro">Não foi possível conferir a sessão. Tente entrar novamente em instantes.</p>}
        <Formulario />
    </main>;
}
