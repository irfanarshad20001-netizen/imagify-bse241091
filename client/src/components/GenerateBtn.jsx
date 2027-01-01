import { useNavigate } from 'react-router-dom'

const GenerateBtn = () => {
    const navigate = useNavigate()

    const onClickHandler = () => {
        navigate('/result')
    }

    return (
        <section className='bg-[#ff5a2b] px-5 py-20 text-[#171712] sm:px-8 lg:px-12'>
            <div className='mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end'>
                <h2 className='display-font max-w-5xl text-[clamp(4rem,9vw,8.5rem)] leading-[0.82]'>
                    Your idea is<br />the only <em>brief.</em>
                </h2>
                <button
                    onClick={onClickHandler}
                    className='rounded-full bg-[#171712] px-8 py-4 text-sm text-white hover:bg-[#f4f1e8] hover:text-[#171712] transition-colors'
                >
                    Create now ↗
                </button>
            </div>
        </section>
    )
}

export default GenerateBtn