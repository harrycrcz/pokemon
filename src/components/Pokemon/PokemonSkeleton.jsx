function PokemonSkeleton() {
  return (
    <div className="bg-gradient-to-br from-yellow-300 to-red-400 rounded-lg p-4 shadow-lg animate-pulse h-80 flex items-center justify-center">
      <div className="text-center">
        <div className="h-32 bg-white rounded-lg mb-2"></div>
        <div className="h-4 bg-white rounded w-24 mx-auto"></div>
      </div>
    </div>
  );
}

export default PokemonSkeleton