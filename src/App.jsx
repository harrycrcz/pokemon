import { useEffect, useState } from 'react'

function App() {
  const [pokeList, setPokeList] = useState([]);
  
  
  //useState to save the input in real time
  const [searchValue, setSearchValue] = useState("");

  

  const filteredPokemon = pokeList.filter(poke => poke.name.toLowerCase().includes(searchValue.toLowerCase()))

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

 
return (
  <div>

    <input value= {searchValue} onChange= {(e)=>setSearchValue(e.target.value)}/>
    <ul>{filteredPokemon.map((pokemon)=><li key={pokemon.id}>{pokemon.name}</li>)}</ul>
  </div>
  

)

} 



export default App