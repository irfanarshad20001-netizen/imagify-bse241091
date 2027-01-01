import { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const Result = () => {
    const [image, setImage] = useState('')
    const [isImageLoaded, setIsImageLoaded] = useState(false)
    const [loading, setLoading] = useState(false)
    const [input, setInput] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const {
        backendUrl,
        token,
        setCredit
    } = useContext(AppContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        if (!input.trim()) return

        setLoading(true)
        setErrorMessage('')

        try {
            const health = await axios.get(
                `${backendUrl}/api/health`,
                { timeout: 3000 }
            )

            if (!health.data.success || !health.data.configReady) {
                throw new Error(
                    health.data.configReady === false
                        ? 'Backend image provider is not configured.'
                        : 'Backend health check failed.'
                )
            }

            const { data } = await axios.post(
                `${backendUrl}/api/image/generate`,
                { prompt: input.trim() },
                { headers: token ? { token } : {} }
            )

            if (!data.success) {
                setErrorMessage(data.message || 'Unable to generate image')
                toast.error(data.message || 'Unable to generate image')
                return
            }

            setImage(data.resultImage)
            setIsImageLoaded(true)
            if (data.creditBalance !== null) {
                setCredit(data.creditBalance)
            }
        } catch (error) {
            const message = error.response?.data?.message ||
                (error.code === 'ERR_NETWORK'
                    ? 'Backend is not running. Start the backend on port 4000.'
                    : error.message || 'Unable to connect to the server')
            setErrorMessage(message)
            toast.error(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            onSubmit={onSubmitHandler}
            className='flex flex-col min-h-[90vh] justify-center items-center'
        >
            <div>
                <div className='relative'>
                    {image ? (
                        <img src={image} alt='Generated result' className='max-w-sm rounded' />
                    ) : (
                        <div className='w-80 sm:w-96 h-72 rounded bg-gradient-to-br from-teal-100 to-orange-100 border border-neutral-300 flex items-center justify-center text-neutral-500 text-sm'>
                            {loading ? 'Generating image...' : 'Your generated image will appear here'}
                        </div>
                    )}
                    <span
                        className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'
                            }`}
                    />
                </div>
                <p className={!loading ? 'hidden' : 'mt-2 text-sm text-gray-600'}>Loading.....</p>
                {errorMessage && (
                    <p className='mt-2 text-sm text-red-600 text-center'>
                        {errorMessage}
                    </p>
                )}
            </div>

            {!isImageLoaded && (
                <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
                    <input
                        onChange={(e) => setInput(e.target.value)}
                        value={input}
                        type='text'
                        placeholder='Describe what you want to generate'
                        className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder-gray-200'
                    />
                    <button
                        type='submit'
                        disabled={loading}
                        className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer'
                    >
                        {loading ? 'Generating...' : 'Generate'}
                    </button>
                </div>
            )}

            {isImageLoaded && (
                <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
                    <p
                        onClick={() => {
                            setIsImageLoaded(false)
                            setImage('')
                        }}
                        className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer'
                    >
                        Generate Another
                    </p>
                    <a
                        href={image || '#'}
                        download
                        className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer'
                    >
                        Download
                    </a>
                </div>
            )}
        </form>
    )
}

export default Result