interface PolaroidFrameProps {
  caption?: string
  /** Max width in px — shrinks fluidly on small screens */
  maxWidth?: number
  /** height / width ratio (default 1.1) */
  aspectRatio?: number
  rotate?: number
  className?: string
  bgClass?: string
}

export default function PolaroidFrame({
  caption,
  maxWidth = 280,
  aspectRatio = 1.1,
  rotate = 0,
  className = '',
  bgClass = '',
}: PolaroidFrameProps) {
  return (
    <div
      className={`polaroid w-full ${className}`}
      style={{
        maxWidth: maxWidth + 24,
        transform: rotate !== 0 ? `rotate(${rotate}deg)` : undefined,
      }}
    >
      {/* Photo area — fluid via padding-bottom trick */}
      <div
        className={`photo-placeholder w-full relative ${bgClass}`}
        style={{ paddingBottom: `${aspectRatio * 100}%` }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          opacity={0.35}
          className="absolute inset-0 m-auto"
          style={{ top: 0, bottom: 0, left: 0, right: 0 }}
        >
          <rect x="4" y="10" width="40" height="30" rx="3" stroke="#8B7355" strokeWidth="2" fill="none" />
          <circle cx="24" cy="25" r="8" stroke="#8B7355" strokeWidth="2" fill="none" />
          <circle cx="36" cy="15" r="2.5" fill="#8B7355" />
        </svg>
      </div>

      {/* Caption */}
      {caption && (
        <p className="font-caveat italic text-navy text-center mt-2 leading-tight text-xs">
          {caption.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </p>
      )}
    </div>
  )
}
