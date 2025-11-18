import { useEffect, useState, useRef } from 'react'

function App() {
    
  const [pokeList, setPokeList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const timeoutId = useRef(null);

  useEffect(()=> {
    const reqPoke = async()=> {
      setIsLoading(true);
      const res= await fetch(`https://pokeapi.co/api/v2/pokemon`);
      const data= await res.json();
      const pokemonPromises = data.results.map(pokemon => {
        return fetch(pokemon.url).then(res => res.json())
      })
      const details = await Promise.all(pokemonPromises);
      const allPokemon = data.results.map((poke,index)=> ({...poke, ...details[index]}))
      setPokeList(allPokemon);
      setIsLoading(false);
    }; reqPoke();
  },[]);

  useEffect(() => {
  setCurrentPage(1);
  }, [searchValue, selectedType]);

  const filteredPokemon = 
    pokeList.filter(poke => {
    const matchName = searchValue === "" || poke.name.toLowerCase().includes(searchValue.toLowerCase())
    const matchType = selectedType === "" || poke.types.some(t => t.type.name === selectedType)

    return matchName && matchType
    })
    //Start and end index. Pokemon's displayed on page
  const itemsPerPage = 20;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pokemonOnPage = filteredPokemon.slice(startIndex, endIndex);

  // Previous and next disable
  const totalPages = Math.ceil(filteredPokemon.length / itemsPerPage)
  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage >= totalPages;
  const goToPrevious = ()=> {
    if (!isPreviousDisabled) {setCurrentPage(currentPage-1); window.scrollTo(0, 0)
    } 
  }
  const goToNext = ()=> {
    if (!isNextDisabled) {setCurrentPage(currentPage+1); window.scrollTo(0, 0);
    } 
  }
    
  
  const allTypes = [...new Set(pokeList.flatMap(poke => poke.types.map(t => t.type.name)))]

  const handleSearch = (value) => {
    setInputValue(value);
    if (timeoutId.current) clearTimeout(timeoutId.current)

    timeoutId.current = setTimeout(() => {
      setSearchValue(value)
    }, 500)
  }
  function PokemonSkeleton() {
      return <li className="skeleton">Loading...</li>;
    }

 
  return (
    <div>

      <input value= {inputValue} onChange= {(e)=>handleSearch(e.target.value)}/>
      <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
        <option value="">All types</option> 
        {allTypes.map((type)=><option key={type} value={type}>{type}</option>)}
      </select>
      <ul>{isLoading ? (
          Array(20).fill(null).map((_, i) => <PokemonSkeleton key={i} />)
        ) : (
          pokemonOnPage.map((pokemon) => <li key={pokemon.id}>{pokemon.name}
          <img src={pokemon.sprites.other['official-artwork'].front_default} alt={pokemon.name} /></li>)
        )}</ul>
      <button onClick={goToPrevious} disabled={isPreviousDisabled}>Previous</button>
      <button onClick={goToNext} disabled={isNextDisabled}>Next</button>
    </div>
    

  )

  } 



export default App