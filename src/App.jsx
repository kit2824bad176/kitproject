import { Route, Routes } from 'react-router-dom';
import Nav from './Components/Nav'
import Home from './Components/Home'
import About from './Components/About'
import NotFound from './Components/NotFound'
import Contact from './Components/Contact';
import './App.css'
function App() {
  return (
    <>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='*' element={<NotFound/>}></Route>
    </Routes>
      
    </>
  )
}

export default App
