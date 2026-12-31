import { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const plans = [
    {
        id: 'Basic',
        price: 1000,
        credits: 100,
        desc: 'Best for personal use.',
    },
    {
        id: 'Advanced',
        price: 5000,
        credits: 500,
        desc: 'Best for business use.',
    },
    {
        id: 'Business',
        price: 25000,
        credits: 5000,
        desc: 'Best for enterprise use.',
    },
]

const BuyCredit = () => {
    const {
        user,
        setShowLogin,
        backendUrl,
        token
    } = useContext(AppContext)
    const [selectedPlan, setSelectedPlan] = useState(null)
    const [reference, setReference] = useState('')
    const [proofImage, setProofImage] = useState('')
    const [loading, setLoading] = useState(false)

    const handlePlanClick = (plan) => {
        if (!user) {
            setShowLogin(true)
            return
        }
        setSelectedPlan(plan)
    }

    const handleProofChange = (event) => {
        const file = event.target.files?.[0]

        if (!file) return
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Payment screenshot must be 5 MB or smaller')
            event.target.value = ''
            return
        }

        const reader = new FileReader()
        reader.onload = () => setProofImage(String(reader.result))
        reader.onerror = () => toast.error('Unable to read payment screenshot')
        reader.readAsDataURL(file)
    }

    const submitPaymentProof = async (event) => {
        event.preventDefault()

        if (!token || !selectedPlan) return
        if (!proofImage) {
            toast.error('Upload your Nayapay payment screenshot')
            return
        }

        setLoading(true)

        try {
            const { data } = await axios.post(
                `${backendUrl}/api/payment/proof`,
                {
                    amount: selectedPlan.price,
                    credits: selectedPlan.credits,
                    reference: reference.trim(),
                    proofImage
                },
                { headers: { token } }
            )

            toast.success(data.message || 'Payment proof submitted')
            setReference('')
            setProofImage('')
            setSelectedPlan(null)
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to submit payment proof'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-[80vh] text-center pt-14 mb-10'>
            <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>
                Our Plans
            </button>
            <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>
                Choose the plan
            </h1>

            <div className='flex flex-wrap justify-center gap-6 text-left'>
                {plans.map((item, index) => (
                    <div
                        key={index}
                        className='bg-white drop-shadow-sm border border-neutral-200 rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500 w-72'
                    >
                        <div className='w-8 h-8 rounded bg-zinc-800 text-white flex items-center justify-center font-bold text-sm'>
                            I
                        </div>
                        <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
                        <p className='text-sm'>{item.desc}</p>
                        <p className='mt-6'>
                            <span className='text-3xl font-medium'>Rs {item.price.toLocaleString('en-PK')}</span> / {item.credits} credits
                        </p>
                        <button
                            onClick={() => handlePlanClick(item)}
                            className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52 cursor-pointer'
                        >
                            {user ? 'Purchase' : 'Get Started'}
                        </button>
                    </div>
                ))}
            </div>

            {selectedPlan && (
                <form
                    onSubmit={submitPaymentProof}
                    className='max-w-xl mx-auto mt-12 bg-white border border-neutral-200 rounded-lg p-6 text-left'
                >
                    <h2 className='text-xl font-semibold text-neutral-800'>
                        Pay for {selectedPlan.id} plan
                    </h2>
                    <p className='mt-2 text-sm text-gray-600'>
                        Send Rs {selectedPlan.price.toLocaleString('en-PK')} to:
                    </p>
                    <div className='mt-4 bg-neutral-100 rounded p-4 text-sm'>
                        <p><strong>Account title:</strong> Rayyan Khalil</p>
                        <p><strong>Nayapay ID:</strong> rayyan.837@nayapay</p>
                        <p><strong>IBAN:</strong> PK10NAYA1234503405492399</p>
                    </div>
                    <p className='mt-4 text-sm text-gray-600'>
                        Use your email or username as the transfer reference, then upload the screenshot.
                    </p>

                    <input
                        value={reference}
                        onChange={(event) => setReference(event.target.value)}
                        placeholder='Payment reference / transaction ID'
                        className='w-full border border-gray-300 rounded px-4 py-2 mt-5 outline-none'
                    />
                    <input
                        type='file'
                        accept='image/*'
                        onChange={handleProofChange}
                        className='w-full mt-4 text-sm'
                    />
                    {proofImage && (
                        <img
                            src={proofImage}
                            alt='Payment proof preview'
                            className='max-h-64 mt-4 rounded border'
                        />
                    )}

                    <button
                        type='submit'
                        disabled={loading}
                        className='w-full bg-gray-800 text-white mt-6 rounded-md py-3 cursor-pointer'
                    >
                        {loading ? 'Submitting...' : 'Submit payment proof'}
                    </button>
                    <button
                        type='button'
                        onClick={() => setSelectedPlan(null)}
                        className='w-full text-gray-600 mt-3 text-sm cursor-pointer'
                    >
                        Cancel
                    </button>
                </form>
            )}
        </div>
    )
}

export default BuyCredit