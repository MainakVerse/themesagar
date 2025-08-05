import FluidArtExperience from "@/components/halftone-waves"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="w-screen h-screen overflow-hidden relative">
      <FluidArtExperience />

      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
        <h2 className="text-lg md:text-xl font-light text-white/80 mb-2 tracking-wider">Welcome To</h2>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 tracking-tight">THEME SAGAR</h1>

        <Button
          size="lg"
          className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 px-8 py-3 text-lg font-medium"
        >
          Churn Deeper For Themes
        </Button>
      </div>
    </main>
  )
}
