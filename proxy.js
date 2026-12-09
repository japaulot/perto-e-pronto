import { NextResponse } from 'next/server';

// Cada página e ação administrativa também confere a sessão no banco.
export function proxy(requisicao) {
    if (requisicao.nextUrl.pathname === '/admin/login') return NextResponse.next();
    const codigo = requisicao.cookies.get('sessao_perto_pronto')?.value;
    if (!/^[0-9a-f]{64}$/.test(codigo || '')) {
        return NextResponse.redirect(new URL('/admin/login', requisicao.url));
    }
    return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
