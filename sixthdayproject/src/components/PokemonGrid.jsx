export default function PokemonGrid({ list }) {
  const pad = (id) => `#${id.toString().padStart(4, "0")}`;

  const typeBg = (t) => {
    const m = {
      normal: "bg-stone-400",
      fire: "bg-orange-500",
      water: "bg-sky-500",
      electric: "bg-amber-400",
      grass: "bg-green-600",
      ice: "bg-cyan-500",
      fighting: "bg-red-700",
      poison: "bg-purple-600",
      ground: "bg-yellow-700",
      flying: "bg-indigo-400",
      psychic: "bg-pink-500",
      bug: "bg-lime-600",
      rock: "bg-yellow-800",
      ghost: "bg-violet-700",
      dragon: "bg-indigo-700",
      dark: "bg-neutral-700",
      steel: "bg-slate-500",
      fairy: "bg-rose-400",
    };
    return m[t] || "bg-gray-400";
  };

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {list.map((p) => {
        const artwork =
          p.sprites?.other?.["official-artwork"]?.front_default ||
          p.sprites?.front_default;

        return (
          <div key={p.id} className="rounded-xl bg-white shadow p-3">
            <div className="rounded-xl bg-gray-100 h-56 flex items-center justify-center">
              {artwork ? (
                <img
                  src={artwork}
                  alt={p.name}
                  className="h-48 object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="h-48" />
              )}
            </div>

            <div className="mt-3 text-xs text-gray-500">{pad(p.id)}</div>
            <h3 className="text-2xl font-bold capitalize mt-1">{p.name}</h3>

            <div className="mt-2 flex gap-2 flex-wrap">
              {p.types.map((t) => (
                <span
                  key={t.type.name}
                  className={`inline-block px-3 py-1 rounded-md text-white text-sm capitalize ${typeBg(
                    t.type.name
                  )}`}
                >
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
