import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { LayoutProvider, LayoutSplashScreen } from '../_metronic/layout/core'
import { MasterInit } from '../_metronic/layout/MasterInit'
import { ThemeModeProvider } from '../_metronic/partials'
import { QueryClient } from '@tanstack/react-query'
import { QueryProvider } from './providers/QueryProviders'

const queryClient = new QueryClient()

const App = () => {
  return (
    <QueryProvider client={queryClient}>
      <Suspense fallback={<LayoutSplashScreen />}>
        <LayoutProvider>
          <ThemeModeProvider>
            <Outlet />
            <MasterInit />
          </ThemeModeProvider>
        </LayoutProvider>
      </Suspense>
    </QueryProvider>
  )
}

export { App }
