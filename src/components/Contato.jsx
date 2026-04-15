export function Contato() {
  const lidarComEnvio = (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso!');
  };

  return (
    <section id="contato" className="contato-section">
      <h2 className="section-title">Vamos Conversar?</h2>
      <form className="form-contato" onSubmit={lidarComEnvio}>
        <div className="form-group">
          <label>Nome</label>
          <input type="text" placeholder="Como devo te chamar?" required />
        </div>
        <div className="form-group">
          <label>E-mail</label>
          <input type="email" placeholder="seu@email.com" required />
        </div>
        <div className="form-group">
          <label>Mensagem</label>
          <textarea rows="5" placeholder="Digite sua ideia ou mensagem..." required></textarea>
        </div>
        <button type="submit" className="btn-enviar">Enviar Mensagem</button>
      </form>
    </section>
  );
}