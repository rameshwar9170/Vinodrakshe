import { useState, useRef } from 'react'

export default function LazyImage({ src, alt, width, height, className = '', blurColor = '#e5e0d8' }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: blurColor }}
      aria-hidden={!alt}
    >
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{ background: `linear-gradient(90deg, ${blurColor} 0%, #f0ebe2 50%, ${blurColor} 100%)`, backgroundSize: '200% 100%' }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
