"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Eye } from "lucide-react"

declare global {
  interface Window {
    dataLayer: any[]
  }
}

export default function Experiencia1Page() {
  const router = useRouter()
  const [canContinue, setCanContinue] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCanContinue(true), 4000)
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "page_view",
        page_title: "Experiência 1 - Algo que poucos tutores percebem",
        page_path: "/experiencia-1",
      })
    }
    return () => clearTimeout(timer)
  }, [])

  const handleContinue = () => {
    setIsExiting(true)
    setTimeout(() => router.push("/experiencia-2"), 350)
  }

  return (
    <main className="max-w-[100vw] overflow-x-hidden bg-[#FAFAFA] text-neutral-900">
      <div
        className={`mx-auto w-full max-w-[720px] px-4 sm:px-6 md:px-8 py-6 sm:py-8 transition-opacity duration-350 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-neutral-200 shadow-sm">
            <Eye className="h-5 w-5 text-neutral-700" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight break-words">
              Algo que poucos tutores percebem
            </h1>
          </div>
        </div>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            Alguns cuidados com nossos pets parecem óbvios. Outros passam despercebidos — não por falta de amor, mas
            porque simplesmente não dão sinais claros no começo.
          </p>
        </section>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            O acúmulo bacteriano na boca, por exemplo, pode começar cedo e costuma avançar de forma silenciosa.
          </p>
        </section>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            Muitos tutores só percebem quando algo já mudou. E isso é mais comum do que parece.
          </p>
        </section>

        <div className="my-6 h-px bg-neutral-200" aria-hidden="true" />

        <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
          Cada pet é diferente. Por isso, o primeiro passo é entender o contexto dele.
        </p>

        <button
          disabled={!canContinue}
          onClick={handleContinue}
          className="mt-5 min-h-[44px] w-full rounded-xl bg-neutral-900 text-white px-4 py-3 text-base font-medium transition disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-800"
        >
          Continuar
        </button>
      </div>
    </main>
  )
}
