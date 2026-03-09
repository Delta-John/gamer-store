import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import { getProductsByCategory } from "../services/api";
import { normalizeFilter } from "../utils/normalizeFilter";

export default function Games() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);

  // Estados dos filtros
  const [platform, setPlatform] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  // 1. Efeito para carregar os dados da API
  useEffect(() => {
    async function loadGames() {
      setLoading(true);
      try {
        const data = await getProductsByCategory("game");
        setGames(data);
        setFilteredGames(data);
      } catch (error) {
        console.error("Erro ao carregar jogos:", error);
      } finally {
        setLoading(false);
      }
    }
    loadGames();
  }, []);

  // 2. Efeito para filtrar a lista localmente
  useEffect(() => {
    let result = games;

    if (platform) {
      const selectedPlatform = normalizeFilter(platform);
      result = result.filter(game =>
        normalizeFilter(game.platform).some(p =>
          selectedPlatform.includes(p)
        )
      );
    }

    if (genre) {
      const selectedGenre = normalizeFilter(genre);
      result = result.filter(game =>
        normalizeFilter(game.genre).some(g =>
          selectedGenre.includes(g)
        )
      );
    }

    if (rating) {
      result = result.filter(
        game => Number(game.rating) >= Number(rating)
      );
    }

    setFilteredGames(result);
  }, [platform, genre, rating, games]);

  // Renderização de Loading
  if (loading) {
    return (
      <div className="loading">
        Carregando jogos...
      </div>
    );
  }

  // Renderização Principal
  return (
    <div className="container page">
      <Filters
        platform={platform}
        setPlatform={setPlatform}
        genre={genre}
        setGenre={setGenre}
        rating={rating}
        setRating={setRating}
      />

      <h1>Jogos</h1>

      {filteredGames.length === 0 ? (
        <p>Nenhum jogo encontrado</p>
      ) : (
        <div className="products-grid">
          {filteredGames.map(game => (
            <ProductCard key={game.id} product={game} />
          ))}
        </div>
      )}
    </div>
  );
} 