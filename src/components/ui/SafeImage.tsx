import { useState } from 'react'
import { images } from '@/lib/images'

type SafeImageProps = {
  src: string
  alt?: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export function SafeImage({ src, alt = '', className = '', loading = 'lazy' }: SafeImageProps) {
  const [current, setCurrent] = useState(src)

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (current !== images.fallback) setCurrent(images.fallback)
      }}
    />
  )
}
