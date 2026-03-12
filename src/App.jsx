
import { Suspense } from 'react';
import './App.css'
import Bottles from './Components/Bottles/Bottles';


function App() {
  const bottlesPromise = async () => {
    const res = await fetch("./bottles.json");
    return res.json();
  }

  return (
    <>
      <h1>Buy Awesome Water Bottels</h1>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Bottles bottlesPromise={bottlesPromise()}></Bottles>
      </Suspense>
    </>
  )
}

export default App
