import React from 'react'
import { useNavigate } from 'react-router';
import "./styles/card.css"

function Card( {
    title,
    language,
    release,
    image,
    description,
    id,
} ) {

    const unavailable = "https://www.movienewz.com/img/films/poster-holder.jpg"
    const navigate = useNavigate();
  return (
    <div className='card__container'>
        <h3>{title }</h3>
        <img src={ image ? `https://image.tmdb.org/t/p/w300/${image}` : unavailable } 
        alt={`Poster about ${title}`} 
        onClick={() => navigate(`/movie/detail/${id}`)}/>
        <p>{language}</p>
        <p>{release}</p>
        <p>{description}</p>
    </div>
  )
}

export default Card
