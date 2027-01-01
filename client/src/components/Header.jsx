import { useNavigate } from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate()

    const onClickHandler = () => {
        navigate('/result')
    }

    return (
        <header className='grain grid-lines relative overflow-hidden border-b border-black/10'>
            <div className='mx-auto grid min-h-[760px] max-w-[1440px] items-end gap-10 px-5 pb-10 pt-20 sm:px-8 lg:grid-cols-[1.35fr_.65fr] lg:px-12 lg:pb-14'>
                <div>
                    <p className='mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-black/55'>Independent AI image studio / 2027</p>
                    <h1 className='display-font max-w-[1050px] text-[clamp(4.2rem,10vw,10.5rem)] leading-[0.78]'>
                        Imagine.<br />
                        <span className='italic text-[#ff5a2b]'>Create.</span>
                    </h1>
                </div>
                <div className='lg:pb-6'>
                    <p className='max-w-md text-lg leading-8 text-black/65'>
                        Turn a sentence into a distinct visual. Free generation is available now; premium better-model access is coming later.
                    </p>
                    <button
                        onClick={onClickHandler}
                        className='mt-8 inline-flex items-center gap-4 rounded-full bg-[#171712] px-7 py-4 text-sm font-medium text-white hover:bg-[#ff5a2b] transition-colors'
                    >
                        Start creating <span aria-hidden='true'>↗</span>
                    </button>
                </div>
            </div>
            <div className='marquee border-t border-black/10 py-3 text-xs uppercase tracking-[0.25em]'>
                <div className='marquee-track'>
                    <span>Text to image · Fast generation · Download ready · Free first creation · </span>
                    <span>Text to image · Fast generation · Download ready · Free first creation · </span>
                </div>
            </div>
        </header>
    )
}

export default Header