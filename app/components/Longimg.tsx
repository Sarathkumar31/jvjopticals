import Image from 'next/image'
import React from 'react'

function Longimg() {
  return (
    <div className="w-full">
      <div className="relative w-full aspect-video">
        <Image
          src="/images/longimg.webp"
          alt="banner"
          fill
          priority
          className="object-contain"
        />
      </div>
    </div>
  )
}

export default Longimg