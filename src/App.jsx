import './App.css'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Show from './pages/Show'
import MinSamling from './pages/MinSamling'
import Sok from './pages/Sok'
import NotFound from './pages/NotFound'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home />} />
          <Route path='/item/:id' element={<Item/>} />
          <Route path='/show/:id' element={<Show/>} />
          <Route path='/sok' element={<Sok/>} />
          <Route path='/min-samling' element={<MinSamling/>} />
          <Route path='*' element={<NotFound/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
