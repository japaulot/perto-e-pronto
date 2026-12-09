// Preserva as instruções do projeto: o Next não deve reescrever AGENTS.md.
const configuracao = {
    agentRules: false,
    experimental: { agentUpgrade: false },
    devIndicators: false,
};

export default configuracao;
