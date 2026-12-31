import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const plans = [
    {
        id: 'Basic',
        price: 10,
        credits: 100,
        desc: 'Best for personal use.',
    },
    {
        id: 'Advanced',
        price: 50,
        credits: 500,
        desc: 'Best for business use.',
    },
    {
        id: 'Business',
        price: 250,
        credits: 5000,
        desc: 'Best for enterprise use.',
    },
]

const BuyCredit = () => {
    const { user, setShowLogin } = useContext(AppContext)

    const handlePlanClick = () => {
        if (!user) {
            setShowLogin(true)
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
                            <span className='text-3xl font-medium'>${item.price}</span> / {item.credits} credits
                        </p>
                        <button
                            onClick={handlePlanClick}
                            className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52 cursor-pointer'
                        >
                            {user ? 'Purchase' : 'Get Started'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default BuyCredit