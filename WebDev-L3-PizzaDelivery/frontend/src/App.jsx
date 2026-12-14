import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Menu from './pages/Menu'
import BuildPizza from './pages/BuildPizza'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/build" element={<BuildPizza />} />
      </Routes>
    </>
  )
}

export default App