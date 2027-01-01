import { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/Home'
import Result from './pages/Result'
import BuyCredit from './pages/BuyCredit'
import AdminPayments from './pages/AdminPayments'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import { AppContext } from './context/AppContext'

const App = () => {
  const { showLogin } = useContext(AppContext)

  return (
    <div className='min-h-screen bg-[#f4f1e8] text-[#171712]'>
      <Navbar />
      {showLogin && <Login />}
      <ToastContainer position='bottom-right' />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/result' element={<Result />} />
        <Route path='/buy' element={<BuyCredit />} />
        <Route path='/admin/payments' element={<AdminPayments />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App