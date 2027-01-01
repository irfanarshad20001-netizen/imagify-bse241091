import { useContext, useRef, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const plans = [
    {
        id: 'Basic',
        price: 1000,
        credits: 100,
        desc: 'For regular personal creation.',
    },
    {
        id: 'Advanced',
        price: 5000,
        credits: 500,
        desc: 'For frequent creators.',
    },
    {
        id: 'Business',
        price: 25000,
        credits: 5000,
        desc: 'For high-volume projects.',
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
    const [proofFileName, setProofFileName] = useState('')
    const proofInputRef = useRef(null)

    const resetPaymentForm = () => {
        setReference('')
        setProofImage('')
        setProofFileName('')
        setSelectedPlan(null)
        if (proofInputRef.current) {
            proofInputRef.current.value = ''
        }
    }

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
        setProofFileName(file.name)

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
            resetPaymentForm()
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
        <div className='min-h-[80vh] px-5 py-20 sm:px-8 lg:px-12'>
            <div className='mx-auto max-w-[1440px]'>
            <p className='text-xs uppercase tracking-[0.22em] text-black/50'>Credits / Manual Nayapay payment</p>
            <h1 className='display-font mt-5 max-w-5xl text-[clamp(4rem,8vw,8rem)] leading-[0.82]'>
                More ideas.<br /><em>More generations.</em>
            </h1>
            <p className='mt-8 max-w-2xl text-lg leading-8 text-black/60'>
                Free creation is available without login. Paid credits give you more generations today and will unlock premium better-model access when it launches.
            </p>

            <div className='mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-black/15 bg-black/15 lg:grid-cols-3'>
                {plans.map((item, index) => (
                    <div
                        key={index}
                        className='bg-[#f4f1e8] p-8'
                    >
                        <div className='grid h-10 w-10 place-items-center rounded-full bg-[#171712] text-sm font-bold text-white'>
                            0{index + 1}
                        </div>
                        <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
                        <p className='text-sm'>{item.desc}</p>
                        <p className='mt-6'>
                            <span className='text-3xl font-medium'>Rs {item.price.toLocaleString('en-PK')}</span> / {item.credits} credits
                        </p>
                        <button
                            onClick={() => handlePlanClick(item)}
                            className='w-full rounded-full bg-[#171712] text-white mt-8 text-sm py-3 hover:bg-[#ff5a2b] hover:text-[#171712] transition-colors'
                        >
                            {user ? 'Purchase' : 'Get Started'}
                        </button>
                    </div>
                ))}
            </div>

            {selectedPlan && (
                <form
                    onSubmit={submitPaymentProof}
                    className='max-w-3xl mx-auto mt-12 bg-[#171712] text-[#f4f1e8] rounded-[2rem] p-7 sm:p-10'
                >
                    <h2 className='text-xl font-semibold text-[#f4f1e8]'>
                        Pay for {selectedPlan.id} plan
                    </h2>
                    <p className='mt-2 text-sm text-white/55'>
                        Send Rs {selectedPlan.price.toLocaleString('en-PK')} to:
                    </p>
                    <div className='mt-4 rounded-2xl bg-white/[0.07] p-5 text-sm'>
                        <p><strong>Account title:</strong> Rayyan Khalil</p>
                        <p><strong>Nayapay ID:</strong> rayyan.837@nayapay</p>
                        <p><strong>IBAN:</strong> PK10NAYA1234503405492399</p>
                    </div>
                    <div className='mt-5 rounded-2xl border border-black/15 bg-[#70b4a8] p-5 text-[#171712]'>
                        <p className='text-xs uppercase tracking-[0.22em] text-black/55'>International payment help</p>
                        <h3 className='display-font mt-3 text-3xl'>Paying from outside Pakistan?</h3>
                        <p className='mt-3 leading-7 text-black/65'>
                            Nayapay is a Pakistan-local account. Use an international remittance or transfer service that can send PKR to a Nayapay ID or IBAN. Fees, exchange rates, and availability vary by provider.
                        </p>
                        <p className='mt-3 leading-7 text-black/65'>
                            If your service cannot send PKR to Nayapay, use a Pakistan remittance/bank transfer service or ask for a different receiving account before sending money.
                        </p>
                    </div>
                    <p className='mt-5 text-sm text-white/55'>
                        Use your email or username as the transfer reference, then upload the screenshot.
                    </p>

                    <input
                        value={reference}
                        onChange={(event) => setReference(event.target.value)}
                        placeholder='Payment reference / transaction ID'
                        className='w-full border border-white/20 bg-white/[0.06] rounded-xl px-4 py-3 mt-5 outline-none'
                    />
                    <input
                        ref={proofInputRef}
                        type='file'
                        accept='image/*'
                        onChange={handleProofChange}
                        className='hidden'
                    />
                    <button
                        type='button'
                        onClick={() => proofInputRef.current?.click()}
                        className='mt-5 w-full rounded-2xl border border-dashed border-[#ff5a2b] bg-[#ff5a2b]/10 px-5 py-5 text-left text-sm text-[#f4f1e8] hover:bg-[#ff5a2b]/20'
                    >
                        <span className='block text-xs uppercase tracking-[0.2em] text-[#ff9b7d]'>Payment proof screenshot</span>
                        <span className='mt-2 block font-medium'>
                            {proofFileName || 'Choose image file'}
                        </span>
                        <span className='mt-1 block text-xs text-white/45'>
                            JPG, PNG or other image format · maximum 5 MB
                        </span>
                    </button>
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
                        onClick={resetPaymentForm}
                        className='w-full text-white/55 mt-3 text-sm cursor-pointer'
                    >
                        Cancel
                    </button>
                </form>
            )}
            </div>
        </div>
    )
}

export default BuyCredit