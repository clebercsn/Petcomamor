"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Heart } from "lucide-react"

declare global {
  interface Window {
    dataLayer: any[]
  }
}

export default function Experiencia2Page() {
  const router = useRouter()
  const [canContinue, setCanContinue] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCanContinue(true), 4000)
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "page_view",
        page_title: "Experiência 2 - Cuidar não precisa ser complicado",
        page_path: "/experiencia-2",
      })
    }
    return () => clearTimeout(timer)
  }, [])

  const handleContinue = () => {
    setIsExiting(true)
    setTimeout(() => router.push("/experiencia-3"), 350)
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
            <Heart className="h-5 w-5 text-neutral-700" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight break-words">
              Cuidar não precisa ser complicado
            </h1>
          </div>
        </div>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            Nem todo tutor consegue manter uma rotina perfeita. A correria do dia a dia, o trabalho, os compromissos…
            tudo pesa.
          </p>
        </section>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            Isso não significa descuido. Significa vida real.
          </p>
        </section>

        <section className="mt-5 rounded-2xl bg-white border border-neutral-200 shadow-sm p-4 sm:p-5">
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
            A maioria das pessoas faz o melhor que pode com o tempo que tem. E cuidar também é buscar formas mais
            simples de acompanhar a saúde do pet.
          </p>
        </section>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 px-3 py-1.5 shadow-sm">
          <Heart className="h-4 w-4 text-neutral-700" aria-hidden="true" />
          <span className="text-xs sm:text-sm text-neutral-700">Vida real. Você faz o melhor que pode.</span>
        </div>

        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <div className="h-px flex-1 bg-neutral-200" />
          <Heart className="h-4 w-4 text-neutral-400" />
          <div className="h-px flex-1 bg-neutral-200" />
        </div>

        <p className="text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
          Existem maneiras de observar isso com mais atenção, sem complicar a rotina.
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
