const BrandMark = ({ compact = false, inverse = false }) => {
    const color = inverse ? '#f4f1e8' : '#171712'
    const background = inverse ? '#171712' : '#ff5a2b'

    return (
        <span className='inline-flex items-center gap-3'>
            <svg
                viewBox='0 0 48 48'
                aria-hidden='true'
                className={compact ? 'h-8 w-8' : 'h-10 w-10'}
            >
                <rect width='48' height='48' rx='14' fill={background} />
                <path
                    d='M10 29.5C15.5 29.5 18 25 18 19.5V10h7v9.5C25 29 20.5 36 11 36H10v-6.5Z'
                    fill={color}
                />
                <path
                    d='M27 10h11v6.5h-4v19h-7v-19h-4V10h4Z'
                    fill={color}
                />
                <circle cx='37.5' cy='36' r='3.5' fill={color} />
            </svg>
            {!compact && (
                <span className='display-font text-2xl font-semibold'>imagify</span>
            )}
        </span>
    )
}

export default BrandMark
