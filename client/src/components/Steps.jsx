const stepsData = [
    {
        title: 'Describe Your Vision',
        description: 'Type a phrase, sentence, or paragraph that describes the image you want to create.',
    },
    {
        title: 'Watch the Magic',
        description: 'Our AI-powered engine will transform your text into a high-quality, unique image in seconds.',
    },
    {
        title: 'Download & Share',
        description: 'Instantly download your creation or share it with the world directly from our platform.',
    },
]

const Steps = () => {
    return (
        <section className='border-b border-black/10 px-5 py-24 sm:px-8 lg:px-12'>
            <div className='mx-auto max-w-[1440px]'>
                <p className='text-xs uppercase tracking-[0.22em] text-black/50'>02 / Workflow</p>
                <h2 className='display-font mt-5 text-5xl leading-[0.9] sm:text-7xl'>Three moves.<br /><em>One image.</em></h2>
                <div className='mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-black/15 bg-black/15 lg:grid-cols-3'>
                {stepsData.map((item, index) => (
                    <div
                        key={index}
                        className='min-h-72 bg-[#f4f1e8] p-8'
                    >
                        <p className='text-xs uppercase tracking-[0.2em] text-black/45'>0{index + 1}</p>
                        <h3 className='display-font mt-16 text-4xl'>{item.title}</h3>
                        <p className='mt-5 max-w-sm leading-7 text-black/60'>{item.description}</p>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )
}

export default Steps