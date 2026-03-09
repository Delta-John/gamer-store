import products from "../data/products";
import ProductCard from "../components/ProductCard";



export default function Home() {
  // Filtra os primeiros 4 jogos
  const featuredGames = products
    .filter(p => p.category === "game")
    .slice(0, 4);

  // Filtra os primeiros 4 consoles
  const featuredConsoles = products
    .filter(product => product.category === "console")
    .slice(0, 4);

  return (

    <div className="container page">
    <div className="home">
      <img src="/imagem/welcome.png" alt="Bem-vindo" 
      className="welcome-retro-imagem"
     />
    </div>


      <h2 className="page-title">Destaques</h2>

      {/* SEÇÃO DE JOGOS (Aparecerá apenas se houver jogos no array) */}
      {featuredGames.length > 0 && (
        <section>
          <h3 className="section-title">🎮 Jogos</h3>
          <div className="products-grid">
            {featuredGames.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* SEÇÃO DE CONSOLES */}
      <section>
        <h3 className="section-title">🕹️ Consoles</h3>
        <div className="products-grid">
          {featuredConsoles.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
    
  );
}