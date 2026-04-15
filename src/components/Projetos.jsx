export function Projetos() {
  const listaProjetos = [
    { 
      id: 1, 
      nome: "Dashboard de Vendas", 
      desc: "Interface administrativa responsiva que simula um painel de controle de e-commerce. Inclui cálculo dinâmico de faturamento e um sistema funcional de carrinho de compras operando direto no navegador." 
    },
    { 
      id: 2, 
      nome: "App de Previsão do Tempo", 
      desc: "Aplicação web que consome dados meteorológicos em tempo real (OpenWeather API). O usuário pode buscar qualquer cidade e a interface se adapta automaticamente às condições do clima local." 
    },
    { 
      id: 3, 
      nome: "Conversor de Moedas em Tempo Real", 
      desc: "Um painel onde o usuário escolhe duas moedas (ex: Dólar para Real) e o valor. O aplicativo consome uma API de câmbio atualizada (como a ExchangeRate-API) e mostra a conversão exata no momento." 
    }
  ];

  return (
    <section id="meus-projetos">
      <h2 className="section-title">Projetos em Destaque</h2>
      <div className="grid-container">
        {listaProjetos.map(p => (
          <div key={p.id} className="card-projeto">
            <h3>{p.nome}</h3>
            <p>{p.desc}</p>
            <div className="links-projeto">
              <a href="#" target="_blank" rel="noreferrer">Ver ao Vivo</a>
              <a href="#" target="_blank" rel="noreferrer">Código Fonte</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}