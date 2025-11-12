import { useEffect, useState } from 'react'

function App() {
    
  const [pokeList, setPokeList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedType, setSelectedType] = useState("");

  useEffect(()=> {
    const reqPoke = async()=> {
      const res= await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20`);
      const data= await res.json();
      const pokemonPromises = data.results.map(pokemon => {
        return fetch(pokemon.url).then(res => res.json())
      })
      const details = await Promise.all(pokemonPromises);
      const allPokemon = data.results.map((poke,index)=> ({...poke, ...details[index]}))
      setPokeList(allPokemon);
    }; reqPoke();
  },[]);


  const filteredPokemon = 
    pokeList.filter(poke => {
    const matchName = searchValue === "" || poke.name.toLowerCase().includes(searchValue.toLowerCase())
    const matchType = selectedType === "" || poke.types.some(t => t.type.name === selectedType)

    return matchName && matchType
    })


  const allTypes = [...new Set(pokeList.flatMap(poke => poke.types.map(t => t.type.name)))]


 
return (
  <div>

    <input value= {searchValue} onChange= {(e)=>setSearchValue(e.target.value)}/>
    <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
      <option value="">All types</option> 
      {allTypes.map((type)=><option key={allTypes.id} value={type}>{type}</option>)}
    </select>
    <ul>{filteredPokemon.map((pokemon)=><li key={pokemon.id}>{pokemon.name}</li>)}</ul>
  </div>
  

)

} 



export default App