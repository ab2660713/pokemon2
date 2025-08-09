 export const fetchPokemon=async()=>{

    const helo = Math.floor(Math.random()*150+1)

    const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${helo}`)
    const data=await response.json()
  return data
}