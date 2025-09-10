import React from 'react'
import { useState, useEffect } from 'react'
import Card from './Card'
import Navbar from './Navbar'
import "./styles/catalog.css"

function Catalog() {
    const [moviePage, setMoviePage] = useState(1)

    const API_KEY = "b5842e3ff69359c889dc92ee405581e4"
    const API_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&&sort_by=popularity.desc&include_adult=false&include_video=false&page=${moviePage}`

    const [movieList, setMovieList] = useState([])
    
    
    const handleNext = () => {
        setMoviePage(moviePage + 1)
    }

    const handlePrevious = () => {
        if(moviePage !== 0)
        setMoviePage (moviePage - 1)
    }
    
      useEffect(() => {
          fetch(API_URL)
            .then(res => res.json())
            .then(data => setMovieList(data.results))
      }, [moviePage])
    
      
      console.log({movieList})
      console.log(movieList.results)
      if(movieList)

  return (
    
    <div className='catalog__container_div'>
        <Navbar />
        <h2>Catalog</h2>
        <div className='catalog__container'>
            {   
                movieList.map(movie => 
                    <div key={movie.id} >
                        <Card 
                            title={movie.title}
                            image={movie.poster_path}
                            release={movie.release_date}
                            id={movie.id}
                            key={movie.id}
                        />
                    </div>  
                )
            }
        </div>
        
        <div className='button__container'>
            <button onClick={handlePrevious} disabled={moviePage === 1 ? true : false}>Previous</button>
            <button onClick={handleNext} >Next</button>
        </div>
        
    </div>
  )
}

export default Catalog
