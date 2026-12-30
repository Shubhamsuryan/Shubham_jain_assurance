import { useEffect } from 'react'

const fullTitle = (title) => (title ? `${title} | JainAssure` : 'JainAssure | Insurance advice since 1984')

// What the last server render asked for. Read by the prerender step.
export const renderedMeta = {}

// Sets the tab title and meta description for the current page.
export function usePageMeta(title, description) {
  if (import.meta.env.SSR) Object.assign(renderedMeta, { title: fullTitle(title), description })

  useEffect(() => {
    document.title = fullTitle(title)
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
