"use client"

import { useEffect, useState } from "react"
import { ShieldCheck } from "lucide-react"

declare global {
  interface Window {
    dataLayer: any[]
  }
}

export default function Experiencia3Page() {
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "page_view",
        page_title: "Experiência 3 - Seguir entendendo com mais calma",
        page_path: "/experiencia-3",
      })
    }
  }, [])

  const handleRedirect = () => {
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "begin_checkout",
        page_title: "Experiência 3 - Iniciando checkout",
        page_path: "/experiencia-3",
      })
    }

    setIsRedirecting(true)
    setTimeout(() => {
      window.location.href = "https://seguro.payt.com.br/a/dXvKY715tXdEOeV4"
    }, 400)
  }

  return (
    <main className="max-w-[100vw] overflow-x-hidden bg-[#FAFAFA] text-neutral-900 min-h-[100svh] flex items-center justify-center px-4 sm:px-6">
      <div
        className={`w-full max-w-[520px] rounded-2xl bg-white border border-neutral-200 shadow-sm p-5 sm:p-6 transition-opacity duration-400 ${
          isRedirecting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-neutral-700" aria-hidden="true" />
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight break-words">
              Seguir entendendo com mais calma
            </h1>
            <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
              Você se importa.
            </p>
            <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
              Agora faz mais sentido olhar para isso com mais atenção, no ritmo certo, sem pressa e sem culpa.
            </p>
            <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed break-words hyphens-auto">
              O próximo passo é continuar entendendo melhor o contexto do seu pet.
            </p>
          </div>
        </div>

        <button
          onClick={handleRedirect}
          className="mt-5 min-h-[44px] w-full rounded-xl bg-neutral-900 text-white px-4 py-3 text-base font-medium transition hover:bg-neutral-800"
        >
          Continuar entendendo melhor
        </button>

        <p className="mt-3 text-xs text-neutral-500 break-words">Você será direcionado para a próxima etapa.</p>
      </div>
    </main>
  )
}
