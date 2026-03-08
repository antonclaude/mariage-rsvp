interface SparkleIconProps {
  size?: number
  className?: string
  color?: string
}

export default function SparkleIcon({ size = 28, className = '', color = '#C9A940' }: SparkleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      {/* 4-pointed star / sparkle */}
      <path
        d="M14 2 L15.8 11.8 L26 14 L15.8 16.2 L14 26 L12.2 16.2 L2 14 L12.2 11.8 Z"
        fill={color}
        opacity={0.85}
      />
    </svg>
  )
}
