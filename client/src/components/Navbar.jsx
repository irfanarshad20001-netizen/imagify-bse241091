import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const { user, setShowLogin, credit, logout } = useContext(AppContext)
    const navigate = useNavigate()

    return (
        <nav className='sticky top-0 z-40 border-b border-black/10 bg-[#f4f1e8]/90 backdrop-blur-xl'>
            <div className='mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12'>
            <Link to='/' className='flex items-center gap-3'>
                <span className='grid h-9 w-9 place-items-center rounded-full bg-[#171712] text-sm font-semibold text-[#f4f1e8]'>I</span>
                <span className='display-font text-2xl font-semibold'>imagify</span>
            </Link>

            <div>
                {user ? (
                    <div className='flex items-center gap-2 sm:gap-3'>
                        <button
                            onClick={() => navigate('/buy')}
                            className='flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-medium hover:bg-black hover:text-white transition-colors'
                        >
                            <span className='text-xs sm:text-sm font-medium text-gray-600'>
                                Credits left : {credit}
                            </span>
                        </button>
                        <p className='text-sm text-black/60 max-sm:hidden'>Hi, {user.name}</p>
                        <div className='relative group'>
                            <div className='w-9 h-9 rounded-full bg-[#171712] text-white flex items-center justify-center text-sm font-medium cursor-pointer'>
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
                        <button onClick={() => navigate('/buy')} className='cursor-pointer text-sm hover:opacity-60'>
                            Credits
                        </button>
                        <button
                            onClick={() => setShowLogin(true)}
                            className='rounded-full bg-[#171712] px-6 py-2.5 text-sm text-white hover:bg-[#ff6b35] transition-colors cursor-pointer'
                        >
                            Login
                        </button>
                    </div>
                )}
            </div>
        </div>
        </nav>
    )
}

export default Navbar