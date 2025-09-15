import { useState } from "react"
import Bonkified from "./Bonkified"
import BonkMeGenerator from "./BonkMeGenerator"

function App() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  return (
    <div className="min-h-screen flex items-center justify-center uppercase bgcontainer">
      {imageUrl === null  ? 
      <BonkMeGenerator username={username} setUsername={setUsername} loading={loading} setLoading={setLoading} setImageUrl={setImageUrl} />
      :<Bonkified username={username} imageUrl={imageUrl} setUsername={setUsername} setImageUrl={setImageUrl} />
      }
    </div>
  )
}

export default App
