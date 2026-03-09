export default function GameCard({ game }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4 hover:scale-105 transition">
      <img src={game.image} alt={game.title} className="rounded-lg" />
      <h3 className="text-white text-lg mt-2">{game.title}</h3>
      <p className="text-gray-400">R$ {game.price}</p>
      <button className="bg-blue-600 w-full mt-2 p-2 rounded">
        Comprar
      </button>
    </div>
  );
}
