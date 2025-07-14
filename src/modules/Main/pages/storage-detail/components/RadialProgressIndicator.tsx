type RadialProgressIndicatorProps = {
    className?: string
    fillPercentage: number
    strokeWidth?: number
    trackStyle?: string
    fillStyle?: string
}

export const RadialProgressIndicator = ({
    className,
    fillPercentage,
    strokeWidth = 15,
    trackStyle = 'stroke-gray-200',
    fillStyle = 'stroke-current'
}: RadialProgressIndicatorProps) => {
    const size = 100
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const strokeDashOffset = circumference * (1 - fillPercentage / 100)

    return (
        <svg viewBox={`0 0 ${size} ${size}`} className={className}>
            {/*
             */}
            <g transform={`rotate(90 ${size / 2} ${size / 2})`}>
                {/* Background ring */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className={trackStyle}
                    fill="none"
                />
                {/* Progress ring */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className={fillStyle}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashOffset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.2s ease-in-out' }}
                />
            </g>
        </svg>
    )
}
