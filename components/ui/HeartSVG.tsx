interface HeartSVGProps {
  size?: number
  className?: string
  variant?: 'sketch' | 'solid'
}

export function HeartSketch({ size = 80, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 90 80"
      fill="none"
      className={className}
    >
      <path
        d="M45 70 C45 70 8 48 8 25 C8 14 16 6 27 8 C33 9 39 13 45 20 C51 13 57 9 63 8 C74 6 82 14 82 25 C82 48 45 70 45 70Z"
        stroke="#E05555"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 1"
      />
      <path
        d="M45 68 C43 64 12 46 11 25 C11 16 18 9 28 11 C35 12 41 17 45 23"
        stroke="#E05555"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        opacity={0.4}
      />
    </svg>
  )
}

export function HeartDuo({ className = '' }: { className?: string }) {
  return (
    <div className={`relative inline-block ${className}`} style={{ width: 80, height: 72 }}>
      {/* Big red heart */}
      <svg
        width="60"
        height="55"
        viewBox="0 0 60 55"
        fill="none"
        className="absolute top-0 left-0"
        style={{ animation: 'heartbeat 1.6s ease-in-out infinite' }}
      >
        <path
          d="M30 48 C30 48 4 32 4 16 C4 8 10 3 18 4 C23 5 27 9 30 14 C33 9 37 5 42 4 C50 3 56 8 56 16 C56 32 30 48 30 48Z"
          fill="#E05555"
        />
      </svg>
      {/* Small pink heart (offset bottom-right) */}
      <svg
        width="36"
        height="33"
        viewBox="0 0 36 33"
        fill="none"
        className="absolute"
        style={{ bottom: 0, right: 0, animation: 'heartbeat 1.6s ease-in-out infinite 0.3s' }}
      >
        <path
          d="M18 28 C18 28 2 19 2 10 C2 5 6 2 11 3 C14 3.5 16 6 18 9 C20 6 22 3.5 25 3 C30 2 34 5 34 10 C34 19 18 28 18 28Z"
          fill="#F0A8A8"
        />
      </svg>
    </div>
  )
}

export default HeartSketch
