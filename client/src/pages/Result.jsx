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
            className='min-h-[calc(100vh-73px)] bg-[#171712] px-5 py-10 text-[#f4f1e8] sm:px-8 lg:px-12'
        >
            <div className='mx-auto max-w-[1440px]'>
                <div className='flex flex-col gap-3 border-b border-white/15 pb-6 sm:flex-row sm:items-end sm:justify-between'>
                    <div>
                        <p className='text-xs uppercase tracking-[0.22em] text-white/45'>Imagify studio / live</p>
                        <h1 className='display-font mt-3 text-5xl leading-none sm:text-7xl'>Describe it.<br /><em className='text-[#ff5a2b]'>We render it.</em></h1>
                    </div>
                    <p className='max-w-sm text-sm leading-6 text-white/55'>
                        Anonymous users can create for free. Paid credits give more generations now and premium better-model access later.
                    </p>
                </div>
                <div className='relative mt-8'>
                    {image ? (
                        <img src={image} alt='Generated result' className='mx-auto max-h-[72vh] w-full max-w-5xl rounded-[2rem] object-contain' />
                    ) : (
                        <div className='grid-lines mx-auto grid min-h-[55vh] max-w-5xl place-items-center rounded-[2rem] border border-white/15 bg-white/[0.03] text-center'>
                            <div>
                                <p className='text-7xl text-[#ff5a2b]'>✦</p>
                                <p className='mt-5 text-xs uppercase tracking-[0.22em] text-white/45'>
                                    {loading ? 'Rendering your idea...' : 'Your image canvas is ready'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
                {errorMessage && (
                    <p className='mt-4 text-center text-sm text-[#ff9b7d]'>
                        {errorMessage}
                    </p>
                )}
                {!isImageLoaded && (
                <div className='mx-auto mt-6 flex max-w-4xl flex-col gap-3 rounded-[1.5rem] border border-white/15 bg-white/[0.06] p-3 sm:flex-row'>
                    <input
                        onChange={(e) => setInput(e.target.value)}
                        value={input}
                        type='text'
                        placeholder='Describe what you want to generate'
                        className='min-h-14 flex-1 bg-transparent px-4 text-base text-white outline-none placeholder:text-white/35'
                    />
                    <button
                        type='submit'
                        disabled={loading}
                        className='rounded-[1rem] bg-[#ff5a2b] px-8 py-4 text-sm font-medium text-[#171712] disabled:opacity-50'
                    >
                        {loading ? 'Generating...' : 'Generate'}
                    </button>
                </div>
                )}

                {isImageLoaded && (
                <div className='mt-6 flex flex-wrap justify-center gap-3 text-sm'>
                    <p
                        onClick={() => {
                            setIsImageLoaded(false)
                            setImage('')
                        }}
                        className='rounded-full border border-white/30 px-7 py-3 hover:bg-white hover:text-[#171712]'
                    >
                        Generate Another
                    </p>
                    <a
                        href={image || '#'}
                        download
                        className='rounded-full bg-[#ff5a2b] px-7 py-3 text-[#171712]'
                    >
                        Download
                    </a>
                </div>
                )}
            </div>
        </form>
    )
}

export default Result