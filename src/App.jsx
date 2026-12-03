import './App.css'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Item from './pages/Item'
import MinSamling from './pages/MinSamling'
import Sok from './pages/Sok'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home />} />
          <Route path='/item/id' element={<Item/>} />
          <Route path='/sok' element={<Sok/>} />
          <Route path='/min-samling' element={<MinSamling/>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
