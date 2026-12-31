import { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'

const Login = () => {
    const [state, setState] = useState('Login')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { setShowLogin, setUser } = useContext(AppContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        // Backend auth API (/api/user/login or /api/user/register) will be wired next
        setUser({ name: name || email.split('@')[0] || 'User', email })
        setShowLogin(false)
    }

    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [])

    return (
        <div className='fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
            <form
                onSubmit={onSubmitHandler}
                className='relative bg-white p-10 rounded-xl text-slate-500 w-80 sm:w-96'
            >
                <h1 className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
                <p className='text-sm text-center mt-1'>
                    {state === 'Login'
                        ? 'Welcome back! Please sign in to continue'
                        : 'Create an account to get started'}
                </p>

                {state !== 'Login' && (
                    <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                        <input
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            type='text'
                            className='outline-none text-sm flex-1'
                            placeholder='Full Name'
                            required
                        />
                    </div>
                )}

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        type='email'
                        className='outline-none text-sm flex-1'
                        placeholder='Email id'
                        required
                    />
                </div>

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        type='password'
                        className='outline-none text-sm flex-1'
                        placeholder='Password'
                        required
                    />
                </div>

                <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password?</p>

                <button
                    type='submit'
                    className='bg-blue-600 w-full text-white py-2 rounded-full cursor-pointer'
                >
                    {state === 'Login' ? 'login' : 'create account'}
                </button>

                {state === 'Login' ? (
                    <p className='mt-5 text-center text-sm'>
                        Don&apos;t have an account?{' '}
                        <span
                            onClick={() => setState('Sign Up')}
                            className='text-blue-600 cursor-pointer'
                        >
                            Sign up
                        </span>
                    </p>
                ) : (
                    <p className='mt-5 text-center text-sm'>
                        Already have an account?{' '}
                        <span
                            onClick={() => setState('Login')}
                            className='text-blue-600 cursor-pointer'
                        >
                            Login
                        </span>
                    </p>
                )}

                <button
                    type='button'
                    onClick={() => setShowLogin(false)}
                    aria-label='Close login modal'
                    className='absolute top-5 right-5 text-neutral-400 hover:text-neutral-700 text-lg leading-none cursor-pointer'
                >
                    ✕
                </button>
            </form>
        </div>
    )
}

export default Login