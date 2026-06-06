import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import FetchData from './components /FetchData'
{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components /Header'
import MainPage from './components /MainPage'
import Footer from './components /Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
        <Header />
        <MainPage />
        <FetchData />
        <Footer />
     
    </>
  )
}

export default App
