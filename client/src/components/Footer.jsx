import BrandMark from './BrandMark'

const Footer = () => {
    return (
        <footer className='bg-[#171712] px-5 py-10 text-[#f4f1e8] sm:px-8 lg:px-12'>
            <div className='mx-auto flex max-w-[1440px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between'>
                <div>
                    <BrandMark inverse />
                    <p className='mt-3 text-sm text-white/45'>Your idea, rendered.</p>
                </div>
                <p className='text-xs uppercase tracking-[0.18em] text-white/45'>© 2027 Imagify / All rights reserved</p>
            </div>
        </footer>
    )
}

export default Footer