import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Menu from './pages/Menu'
import BuildPizza from './pages/BuildPizza'
import Auth from './pages/Auth'
import Tray from './pages/Tray'
import Orders from './pages/Orders'
import Staff from './pages/Staff'
import StaffStock from './pages/StaffStock'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/build" element={<BuildPizza />} />
          <Route path="/signin" element={<Auth />} />
          <Route path="/tray" element={<Tray />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/staff/stock" element={<StaffStock />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App