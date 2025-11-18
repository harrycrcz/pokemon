import { useEffect, useState, useRef } from 'react'
import { PokemonCard, PokemonSkeleton, SearchControls, Pagination } from './components'

function App() {
    
  const [pokeList, setPokeList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const timeoutId = useRef(null);


  // Fetch all pokemon
  useEffect(()=> {
    const reqPoke = async()=> {
      setIsLoading(true);
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1025`);
      const data = await res.json();
      const pokemonPromises = data.results.map(pokemon => {
        return fetch(pokemon.url).then(res => res.json())
      })
      const details = await Promise.all(pokemonPromises);
      const allPokemon = data.results.map((poke, index) => ({...poke, ...details[index]}))
      setPokeList(allPokemon);
      setIsLoading(false);
    }; 
    reqPoke();
  },[]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue, selectedType]);

  // Filter pokemon
  const filteredPokemon = pokeList.filter(poke => {
    const matchName = searchValue === "" || poke.name.toLowerCase().includes(searchValue.toLowerCase())
    const matchType = selectedType === "" || poke.types.some(t => t.type.name === selectedType)
    return matchName && matchType
  })

  // Pagination logic
  const itemsPerPage = 20;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pokemonOnPage = filteredPokemon.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredPokemon.length / itemsPerPage)
  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage >= totalPages;

  // Handlers
  const goToPrevious = () => {
    if (!isPreviousDisabled) {
      setCurrentPage(currentPage - 1)
      window.scrollTo(0, 0)
    } 
  }

  const goToNext = () => {
    if (!isNextDisabled) {
      setCurrentPage(currentPage + 1)
      window.scrollTo(0, 0)
    } 
  }

  const handleSearch = (value) => {
    setInputValue(value);
    if (timeoutId.current) clearTimeout(timeoutId.current)
    timeoutId.current = setTimeout(() => {
      setSearchValue(value)
    }, 500)
  }

  // Get all unique types
  const allTypes = [...new Set(pokeList.flatMap(poke => poke.types.map(t => t.type.name)))]




  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-400 p-4 md:p-8" style={{ fontFamily: "'Press Start 2P', cursive" }}>
      
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-yellow-300 drop-shadow-lg mb-2" style={{ textShadow: '4px 4px 0 #000' }}>
          POKÉDEX
        </h1>
        <p className="text-white text-sm md:text-base" style={{ textShadow: '2px 2px 0 #000' }}>Gotta Catch 'Em All!</p>
      </div>

      {/* Search and Filter Controls */}
      <SearchControls 
        inputValue={inputValue}
        onSearchChange={handleSearch}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        allTypes={allTypes}
      />

      {/* Pokemon Grid */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {isLoading ? (
            Array(20).fill(null).map((_, i) => <PokemonSkeleton key={i} />)
          ) : (
            pokemonOnPage.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} />)
          )}
        </div>
      </div>

      {/* Pagination Controls */}
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={goToPrevious}
        onNext={goToNext}
        isPreviousDisabled={isPreviousDisabled}
        isNextDisabled={isNextDisabled}
      />
    </div>
  )
}

export default App
