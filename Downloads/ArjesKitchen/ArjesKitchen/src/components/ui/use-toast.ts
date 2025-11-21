// From: https://ui.shadcn.com/docs/components/toast

import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = {
  id: string
  title?: string
  description?: string
}

export const toast = ({ title, description }: Partial<ToasterToast>) => {
  const id = Math.random().toString()
  const event = new CustomEvent("shadcn-toast", {
    detail: { id, title, description },
  })
  window.dispatchEvent(event)
}

export const useToast = () => {
  const [toasts, setToasts] = React.useState<ToasterToast[]>([])

  React.useEffect(() => {
    function handleAdd(event: any) {
      const t = event.detail as ToasterToast
      setToasts((prev) => [...prev.slice(-TOAST_LIMIT + 1), t])
      setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id))
      }, TOAST_REMOVE_DELAY)
    }

    window.addEventListener("shadcn-toast", handleAdd)
    return () => window.removeEventListener("shadcn-toast", handleAdd)
  }, [])

  return { toasts }
}
