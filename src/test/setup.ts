import '@testing-library/jest-dom'
import { vi } from 'vitest'
import React from 'react'

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  
  // A dynamic proxy that returns a standard DOM component for any motion.xxx call
  const customMotion = new Proxy(
    {},
    {
      get(_target, key) {
        if (typeof key !== 'string') return undefined
        
        // Return a component that forwards refs and renders standard tags
        const Component = React.forwardRef(({ children, initial, animate, exit, transition, variants, layoutId, ...props }: any, ref) => {
          return React.createElement(key, { ...props, ref }, children)
        })
        Component.displayName = `motion.${key}`
        return Component
      },
    }
  )

  return {
    ...actual,
    motion: customMotion,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  }
})
