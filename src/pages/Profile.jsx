export default function Profile() {
  return (
    <div className="perfil-page">
      <div className="perfil-card">
        <h2 className="perfil-title">Meu Perfil</h2>

        {/* DADOS PESSOAIS */}
        <section className="perfil-section">
          <h3>Dados pessoais</h3>

          <div className="form-group">
            <label>Nome completo</label>
            <input type="text" placeholder="Digite seu nome" />
          </div>

          <div className="form-group">
            <label>CPF</label>
            <input type="text" placeholder="000.000.000-00" />
          </div>
        </section>

        {/* ENDEREÇO */}
        <section className="perfil-section">
          <h3>Endereço de entrega</h3>

          <div className="form-row">
            <div className="form-group">
              <label>CEP</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Número</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-group">
            <label>Rua</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Cidade</label>
            <input type="text" />
          </div>
        </section>

        <button className="perfil-button">Salvar informações</button>
      </div>
    </div>
  );
}
