export default function PokemonCard({ pokemon }) {
  const artwork =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default;

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg flex items-center gap-6">
      <img
        src={artwork}
        alt={pokemon.name}
        className="h-32 w-32 object-contain"
      />
      <div>
        <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
        <p className="text-gray-600">ID: #{pokemon.id}</p>
        <div className="mt-2">
          Types:{" "}
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className="inline-block px-2 py-1 bg-gray-200 rounded-md mr-2 capitalize"
            >
              {t.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
