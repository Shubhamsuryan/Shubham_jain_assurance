import { useSyncExternalStore } from 'react'

const never = () => () => {}

// False while rendering the pre-built HTML and its first matching pass in the
// browser, true after. Use it for anything that depends on the visitor.
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false)
