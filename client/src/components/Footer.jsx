const Footer = () => {
    return (
        <div className='flex items-center justify-between gap-4 py-3 mt-20'>
            <span className='text-2xl font-bold text-stone-800'>imagify</span>

            <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>
                Copyright @Imagify | All rights reserved.
            </p>

            <div className='flex gap-2.5 text-sm text-gray-600'>
                <span className='px-2 py-1 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100'>
                    FB
                </span>
                <span className='px-2 py-1 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100'>
                    X
                </span>
                <span className='px-2 py-1 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100'>
                    IG
                </span>
            </div>
        </div>
    )
}

export default Footer