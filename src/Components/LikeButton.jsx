import React, { useState } from 'react'
import './likeButton.css'

export default function LikeButton(props) {
  let [like,setLike] = useState('🤍')
  let [count,setCount] = useState(0)
  let handleLike = ()=>{
    if(like == '🤍'){
      setLike('❤️')
      setCount(count+1)
    }else{
      setLike('🤍')
      setCount(0)
    }
  }
  return (
    <div className="card">
      <div className="card-img-box">
        <img src={props.image} alt={props.title} className="card-img" />
      </div>

      <div className="card-content">
        <h3 className="card-title">{props.title}</h3>
        <p className="card-subtitle">{props.subtitle}</p>
        <p className="card-desc">{props.description}</p>
        <button className="card-btn">Watch trailer</button>
        <button onClick={handleLike}>{like}</button>
        <p>{count} Likes</p>
      </div>
    </div>
  )
}
