import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const { user, setShowLogin, credit, logout } = useContext(AppContext)
    const navigate = useNavigate()

    return (
        <div className='flex items-center justify-between py-4'>
            <Link to='/' className='flex items-center gap-2'>
                <span className='text-2xl sm:text-3xl font-bold text-stone-800'>imagify</span>
            </Link>

            <div>
                {user ? (
                    <div className='flex items-center gap-2 sm:gap-3'>
                        <button
                            onClick={() => navigate('/buy')}
                            className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-500 cursor-pointer'
                        >
                            <span className='text-xs sm:text-sm font-medium text-gray-600'>
                                Credits left : {credit}
                            </span>
                        </button>
                        <p className='text-gray-600 max-sm:hidden pl-4'>Hi, {user.name}</p>
                        <div className='relative group'>
                            <div className='w-9 h-9 rounded-full bg-zinc-800 text-white flex items-center justify-center text-sm font-medium cursor-pointer'>
                                {user.name?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12'>
                                <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm'>
                                    <li
                                        onClick={logout}
                                        className='py-1 px-3 cursor-pointer hover:bg-gray-100 rounded'
                                    >
                                        Logout
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='flex items-center gap-2 sm:gap-5'>
                        <p onClick={() => navigate('/buy')} className='cursor-pointer text-sm sm:text-base'>
                            Pricing
                        </p>
                        <button
                            onClick={() => setShowLogin(true)}
                            className='bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full cursor-pointer'
                        >
                            Login
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Navbar