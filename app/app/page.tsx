
const jogos = [
  {
    numero: "01",
    nome: "AURA BATTLE",
    categoria: "COMBATE ESTRATÉGICO",
    descricao:
      "Entre na arena, desenvolva suas habilidades e conquiste seu lugar entre os melhores.",
    status: "PRIMEIRO LANÇAMENTO",
    classe: "battle",
  },
  {
    numero: "02",
    nome: "AURA IMPÉRIOS",
    categoria: "ESTRATÉGIA E CONSTRUÇÃO",
    descricao:
      "Construa seu próprio império, desenvolva sua economia e domine o mapa.",
    status: "EM DESENVOLVIMENTO",
    classe: "imperios",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="logo" href="#">
          AURA<span>GAMES</span>
          <i>.</i>
        </a>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#jogos">Jogos</a>
          <a href="#sobre">Sobre</a>
        </nav>

        <a className="login-button" href="#cadastro">
          ENTRAR <span>↗</span>
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" />
            UMA NOVA ERA DOS GAMES
          </div>

          <h1>
            SEU JOGO.
            <br />
            SUA <span>HISTÓRIA.</span>
            <br />
            SEU LEGADO.
          </h1>

          <p>
            Entre no universo AURA GAMES.
            Desenvolva suas habilidades,
            enfrente desafios e conquiste seu espaço.
          </p>

          <div className="hero-actions">
            <a href="#jogos" className="primary-button">
              EXPLORAR JOGOS <span>→</span>
            </a>
            <a href="#sobre" className="secondary-button">
              CONHECER A AURA
            </a>
          </div>

          <div className="hero-footer">
            <span>01 — PLATAFORMA DE JOGOS</span>
            <span>BETA EM PREPARAÇÃO</span>
          </div>
        </div>

        <div className="hero-symbol" aria-hidden="true">
          A
          <span />
        </div>
      </section>

      <section className="games-section" id="jogos">
        <div className="section-heading">
          <div>
            <span className="section-label">NOSSO UNIVERSO</span>
            <h2>ESCOLHA SUA <span>ARENA.</span></h2>
          </div>
          <p>
            Dois universos. Diferentes estratégias.
            Uma única conta.
          </p>
        </div>

        <div className="games-grid">
          {jogos.map((jogo) => (
            <article
              className={`game-card ${jogo.classe}`}
              key={jogo.numero}
            >
              <div className="game-top">
                <span>GAME {jogo.numero}</span>
                <span className="game-status">{jogo.status}</span>
              </div>

              <div className="game-art">
                <span className="game-number">{jogo.numero}</span>
                <div className="art-orbit" />
                <div className="art-core">
                  {jogo.classe === "battle" ? "⚔" : "♜"}
                </div>
              </div>

              <div className="game-info">
                <span className="game-category">{jogo.categoria}</span>
                <h3>{jogo.nome}</h3>
                <p>{jogo.descricao}</p>
                <a href="#cadastro" className="game-link">
                  {jogo.classe === "battle"
                    ? "EM BREVE"
                    : "EM DESENVOLVIMENTO"}
                  <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="community" id="sobre">
        <span className="section-label">UMA CONTA. VÁRIOS UNIVERSOS.</span>
        <h2>SUA JORNADA<br />COMEÇA NA <span>AURA.</span></h2>
        <p>
          Um perfil global para acompanhar suas conquistas,
          estatísticas e evolução em todos os jogos.
        </p>
        <a href="#cadastro" className="primary-button">
          QUERO FAZER PARTE <span>→</span>
        </a>
      </section>

      <section className="signup" id="cadastro">
        <div>
          <span className="section-label">AURA GAMES — BETA</span>
          <h2>O PRÓXIMO<br />JOGADOR PODE SER <span>VOCÊ.</span></h2>
          <p>
            Estamos preparando nossa primeira versão.
            Em breve, você poderá criar sua conta e jogar.
          </p>
        </div>
        <div className="signup-box">
          <div className="signup-icon">A.</div>
          <h3>ACESSO BETA</h3>
          <p>Cadastro estará disponível na próxima etapa.</p>
          <span className="coming-soon">CADASTRO EM PREPARAÇÃO</span>
        </div>
      </section>

      <footer>
        <a className="logo" href="#">
          AURA<span>GAMES</span><i>.</i>
        </a>
        <p>© 2026 AURA GAMES. TODOS OS DIREITOS RESERVADOS.</p>
        <span>PLAY YOUR LEGACY.</span>
      </footer>
    </main>
  );
      }
                  
