import './App.css'
import navImg from './assets/logo.png'
import dollarImg from './assets/Currency.png'
import AvailablePlayers from './components/AvailablePayers/AvailablePlayers'
import SelectedPlayers from './assets/components/SelectedPlayers/SelectedPlayers'
import { Suspense } from 'react'

const fetchPlayers = async ()=>{
  const res = await fetch('/players.json')
  return res.json()
}


function App() {

  const playerPromise = fetchPlayers()

  return (
    <>
      <div className="navbar max-w-[1200px] mx-auto bg-base-100 shadow-sm">
  <div className="flex-1">
    <img className='w-[60px] h-[60px]' src={navImg} alt="" />
  </div>
  <div className="flex items-center gap-[5px]">
    <span>6000000000</span>
    <span> Coin</span>
    <img src={dollarImg} alt="" />
  </div>
</div>

<Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
  <AvailablePlayers playerPromise={playerPromise}></AvailablePlayers>
</Suspense>
<SelectedPlayers></SelectedPlayers>





    </>
  )
}

export default App
