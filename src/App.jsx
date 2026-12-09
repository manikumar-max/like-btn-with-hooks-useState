import { useState } from 'react'
import MyUseStateEx from './Components/MyUseStateEx'
import LikeButton from './Components/LikeButton'


const movies = [
  {
    id: 1,
    title: "KGF: Chapter 2",
    subtitle: "Action • 2022 • 8.3/10",
    description: "Rocky takes control of the Kolar Gold Fields while facing deadlier enemies and government forces.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
    tag: "Blockbuster"
  },
  {
    id: 2,
    title: "Interstellar",
    subtitle: "Sci-Fi • 2014 • 8.7/10",
    description: "A team of explorers travels through a wormhole in space to ensure humanity's survival.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
    tag: "Top Rated"
  },
  {
    id: 3,
    title: "The Dark Knight",
    subtitle: "Crime • 2008 • 9.0/10",
    description: "Batman faces his greatest psychological and physical test when the Joker wreaks havoc on Gotham.",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
    tag: "Classic"
  },
  {
    id: 4,
    title: "Inception",
    subtitle: "Thriller • 2010 • 8.8/10",
    description: "A thief who steals corporate secrets through dream-sharing technology is tasked with planting an idea.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500"
  }
];
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '30px' }}>
      {movies.map((movie) => (
        <LikeButton
          key={movie.id}
          title={movie.title}
          subtitle={movie.subtitle}
          description={movie.description}
          image={movie.image}
        />
      ))}
    </div>
    </>
  )
}

export default App
