'use client'

import dynamic from 'next/dynamic'

// Dynamically import shader components to prevent SSR window reference errors in Next.js
const Shader = dynamic(() => import('shaders/react').then(mod => mod.Shader), { ssr: false })
const Swirl = dynamic(() => import('shaders/react').then(mod => mod.Swirl), { ssr: false })
const ChromaFlow = dynamic(() => import('shaders/react').then(mod => mod.ChromaFlow), { ssr: false })
const FlutedGlass = dynamic(() => import('shaders/react').then(mod => mod.FlutedGlass), { ssr: false })
const Dither = dynamic(() => import('shaders/react').then(mod => mod.Dither), { ssr: false })

export default function GlobalShader() {
  return (
    <Shader className="w-full h-full">
      <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
      <ChromaFlow
        baseColor="#ffffff"
        downColor="#ff5f03"
        leftColor="#ff5f03"
        rightColor="#ff5f03"
        upColor="#ff5f03"
        momentum={13}
        radius={3.5}
      />
      <FlutedGlass
        aberration={0.61}
        angle={31}
        frequency={8}
        highlight={0.12}
        highlightSoftness={0}
        lightAngle={-90}
        refraction={4}
        shape="rounded"
        softness={1}
        speed={0.15}
      />
      <Dither
        pattern="blueNoise"
        pixelSize={1}
        colorMode="source"
        opacity={0.03}
      />
    </Shader>
  )
}
