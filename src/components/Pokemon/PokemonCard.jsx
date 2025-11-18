function PokemonCard({ pokemon }) {
  return (
    <div className="bg-gradient-to-br from-yellow-300 to-red-400 rounded-xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 cursor-pointer border-4 border-black">
      <div className="bg-white rounded-lg p-2 mb-3 h-40 flex items-center justify-center overflow-hidden">
        <img 
          src={pokemon.sprites.other['official-artwork'].front_default} 
          alt={pokemon.name}
          className="h-full w-full object-contain"
        />
      </div>
      <h3 className="text-center font-bold text-lg capitalize text-black mb-2">{pokemon.name}</h3>
      <div className="flex flex-wrap gap-1 justify-center">
        {pokemon.types.map((type) => (
          <span 
            key={type.type.name}
            className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full"
          >
            {type.type.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard