import { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const Login = () => {
    const [state, setState] = useState('Login')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const {
        setShowLogin,
        setUser,
        setToken,
        setCredit,
        backendUrl
    } = useContext(AppContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const endpoint = state === 'Login' ? 'login' : 'register'
            const body = state === 'Login'
                ? { email, password }
                : { name, email, password }
            const { data } = await axios.post(
                `${backendUrl}/api/user/${endpoint}`,
                body
            )

            if (!data.success) {
                toast.error(data.message || 'Unable to authenticate')
                return
            }

            localStorage.setItem('token', data.token)
            setToken(data.token)
            setUser(data.user)
            setCredit(data.user.creditBalance)
            setShowLogin(false)
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to connect to the server'
            )
        } finally {
            setLoading(false)
        }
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
                        minLength={state === 'Sign Up' ? 8 : undefined}
                        className='outline-none text-sm flex-1'
                        placeholder='Password'
                        required
                    />
                </div>

                <button
                    type='submit'
                    disabled={loading}
                    className='bg-[#171712] w-full text-white py-3 rounded-full cursor-pointer hover:bg-[#ff5a2b] hover:text-[#171712]'
                >
                    {loading
                        ? 'Please wait...'
                        : state === 'Login'
                            ? 'login'
                            : 'create account'}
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