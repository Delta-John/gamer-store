export default function Filters({
  platform,
  setPlatform,
  genre,
  setGenre,
  rating,
  setRating
}) {
  return (
    <div className="filters">
      {/* Plataforma */}
      <select value={platform} onChange={e => setPlatform(e.target.value)}>
        <option value="">Todas plataformas</option>
        <option value="Game Gear">Game Gear</option>
        <option value="Game Boy">Game Boy</option>
        <option value="Master System">Master System</option>
        <option value="Mega Drive">Mega Drive</option>
      </select>

      {/* Gênero */}
      <select value={genre} onChange={e => setGenre(e.target.value)}>
        <option value="">Todos gêneros</option>
        <option value="Ação">Ação</option>
        <option value="Aventura">Aventura</option>
        <option value="Beat 'em up">Beat 'em up</option>
        <option value="Run and Gun">Run and Gun</option>
        <option value="RPG">RPG</option>
      </select>

      {/* Avaliação */}
      <select value={rating} onChange={e => setRating(e.target.value)}>
        <option value="">Todas avaliações</option>
        <option value="8">⭐ 8+</option>
        <option value="9">⭐ 9+</option>
      </select>
    </div>
  );
}