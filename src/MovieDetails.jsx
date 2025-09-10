import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from "react-router";
import Navbar from './Navbar';
import "./styles/moviedetails.css"

function MovieDetails() {

    const { id } = useParams()
     const API_KEY = "b5842e3ff69359c889dc92ee405581e4"
     const API_URL_ID = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
    const unavailable = "https://www.movienewz.com/img/films/poster-holder.jpg"
    const [movieDetails, setMovieDetails] = useState([])
    const [spokenLang, setSpokenLang] = useState([])
    const [productionComp, setProductionComp] = useState([])

        
          useEffect(() => {
              fetch(API_URL_ID)
                .then(res => res.json())
                .then(data => setMovieDetails(data) )          
          }, [id])

          useEffect(() => {
              fetch(API_URL_ID)
                .then(res => res.json())
                .then(data => setSpokenLang(data.spoken_languages) )          
          }, [movieDetails])

          useEffect(() => {
              fetch(API_URL_ID)
                .then(res => res.json())
                .then(data => setProductionComp(data.production_companies) )          
          }, [movieDetails])


          const spokenLangMovie = () => spokenLang.map((item) => item.name)
          const productionCompMovie = () => productionComp.map((item) => item.logo_path)

          console.log(movieDetails)
          console.log({spokenLang})
          console.log({productionComp})

          

          const newMoviesArr = [{...movieDetails}]
          console.log(newMoviesArr)
          
  return (
    
    <div>
        <Navbar />
        <div className='moviedetails__container'>
            {
            newMoviesArr ? 
            (newMoviesArr.map(movie => (
                <div key={movie.id} className='moviedetails__info'>
                    <h2>{movie.title}</h2>
                    <img src={ movie.poster_path ? `https://image.tmdb.org/t/p/w300/${movie.poster_path}` : unavailable } 
                      alt={`Poster about ${movie.title}`} />
                    <p>Description: {movie.overview}</p>

                    <p>Release Date: {movie.release_date}</p>
                    <img src={ `https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`} className='img__backdrop'/>
                    <p>Homepage: {movie.homepage}</p>
                    <p>Popularity: {movie.popularity}</p>
                    <p>Vote Avg: {movie.vote_average}</p>
                    <p>Status: {movie.status}</p>
                    
                 </div>
            )
                
            ))
            : undefined
        }
        <p>Language: {spokenLangMovie()}</p>
        <div><p>Production Companies:</p>
          {
            <img src={ `https://image.tmdb.org/t/p/w200/${productionCompMovie()}`} className='img__companies'/>
          }</div>
        </div>
        
    </div>
  )
}

export default MovieDetails
