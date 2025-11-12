import { useEffect, useState } from 'react'

function App() {
  const [pokeList, setPokeList] = useState([]);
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

 
console.log(pokeList)

} 



export default App