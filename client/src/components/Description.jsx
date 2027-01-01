const Description = () => {
    return (
        <section className='border-b border-black/10 px-5 py-24 sm:px-8 lg:px-12'>
            <div className='mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.7fr_1.3fr]'>
                <div>
                    <p className='text-xs uppercase tracking-[0.22em] text-black/50'>01 / The studio</p>
                    <h2 className='display-font mt-5 text-5xl leading-[0.9] sm:text-7xl'>
                        From words<br />to <em>worlds.</em>
                    </h2>
                </div>
                <div className='grid gap-5 sm:grid-cols-2'>
                    <div className='min-h-72 rounded-[2rem] bg-[#171712] p-8 text-[#f4f1e8]'>
                        <p className='text-xs uppercase tracking-[0.2em] text-white/45'>Prompt</p>
                        <p className='display-font mt-10 text-4xl leading-tight'>A quiet city floating above the clouds at sunrise.</p>
                    </div>
                    <div className='grid min-h-72 place-items-center rounded-[2rem] bg-[#70b4a8] p-8 text-center'>
                        <div>
                            <p className='text-7xl'>✦</p>
                            <p className='mt-4 text-sm uppercase tracking-[0.18em]'>Your visual appears here</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Description