import React, { useContext, useEffect, useState } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'
const PokeCard = () => {

    const { pokemon,dispatch,visibility,score } = useContext(PokeContext)
   
    const [answer,setAnswer]=useState("")
    const { width, height } = useWindowSize()
    
    const checkAnser=(e)=>{
        e.preventDefault()
       if(answer===pokemon.name){
        dispatch({
            type:"INCREASE_SCORE"
        })
        
        getPokemon()
       }
       else{
        dispatch({
            type:"DECREASE_SCORE"
        })
        getPokemon()
       }
        

       setAnswer("")
    }
const getPokemon=async()=>{
    dispatch({
        type:"CHANGE_VISIBILITY"
    })
    setTimeout(() => {
        dispatch({
            type:"CHANGE_VISIBILITY"
        })
    }, 1000);
const data=await fetchPokemon()

setTimeout(() => {
    dispatch({
        type:"GET_POKEMON",
        payload:{name:data.name,imageURL:data.sprites.other.dream_world.front_default}
    })
}, 1000);
}
useEffect(()=>{
getPokemon()
},[])
if(score===100){
    return <>
        < Confetti
  width={width}
  height={height}
/>
<h1 className="text-center my-4 text-3xl font-bold">YOU ARE WINNER</h1>
  <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/07ba2f00-7724-405c-b082-d795efc00d81/d5ubqtp-17d0e378-e664-4113-866f-c843aa170995.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzA3YmEyZjAwLTc3MjQtNDA1Yy1iMDgyLWQ3OTVlZmMwMGQ4MVwvZDV1YnF0cC0xN2QwZTM3OC1lNjY0LTQxMTMtODY2Zi1jODQzYWExNzA5OTUuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.2ROnyHwt7AM7vCX5gp4IU5BE1X_eMpBA1JV9WXlyGNo" className='h-52' alt="" />
   <button onClick={()=>window.location.reload()} className='bg-cyan-600 w-full py-2 px-4 rounded-md text-white font-bold hover:bg-cyan-800 cursor-pointer'>Play Again</button>
    </>
}
if(!pokemon){
    return (
        <h1 className="text-center text-gray-400 text-2xl font-bold">Loading</h1>
    )
}

  
    return (
        <div className="border border-gray-200 rounded-md p-4 flex flex-col items-center justify-center">
            <img src={pokemon.imageURL} className={!visibility?'h-52 brightness-0':'h-52'} alt="" />
            <form onSubmit={checkAnser}>
                <input type="text" onChange={e=>setAnswer(e.target.value)} placeholder='Enter Pokemon Name' className='my-4 p-1 border-b-1 border-gray-500 w-80 focus:outline-none' />
                <button className='bg-emerald-500 hover:bg-emerald-600 cursor-pointer py-1 px-4 w-80 font-semibold text-white rounded-md'>Submit Answer</button>
            </form>
        </div>
    )
}

export default PokeCard
