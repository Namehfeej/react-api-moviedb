import React from 'react'
import { useEffect, useState } from 'react'
import Card from './Card'
import "./styles/trending.css"

function Trending() {

    const API_KEY = "b5842e3ff69359c889dc92ee405581e4"
    const API_URL = `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
    

    const [movieTrending, setMovieTrending] = useState([])
     
    
      useEffect(() => {
          fetch(API_URL)
            .then(res => res.json())
            .then(data => setMovieTrending(data.results))
      }, [])
    
      
      console.log({movieTrending})
      console.log(movieTrending.results)
      if(movieTrending)

  return (
    <div className='trending__container'>
      {   
          movieTrending.map(movie => 
            <div key={movie.id}>
              <Card 
                  title={movie.title}
                  image={movie.poster_path}
                  id={movie.id}
                  key={movie.id}
              />
            </div>  
          )
      }
    </div>
  )
}

export default Trending
