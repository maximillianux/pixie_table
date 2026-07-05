'use client'

import { Sparkle, Star, StarFour } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Toast } from './Toast'
import { OnboardingModal } from './OnboardingModal'
import { Dashboard } from './screens/Dashboard'
import { NewSearch } from './screens/NewSearch'
import { Restaurants } from './screens/Restaurants'
import { SearchDetail } from './screens/SearchDetail'
import { Alerts } from './screens/Alerts'
import { Settings } from './screens/Settings'

function ActiveScreen() {
  const { state } = useApp()
  switch (state.screen) {
    case 'new': return <NewSearch />
    case 'restaurants': return <Restaurants />
    case 'detail': return <SearchDetail />
    case 'alerts': return <Alerts />
    case 'settings': return <Settings />
    default: return <Dashboard />
  }
}

export function AppShell() {
  const { state } = useApp()

  return (
    <div
      className="flex h-screen w-full overflow-hidden font-nunito"
      style={{ color: '#16233F', background: '#EEF3FF' }}
    >
      <Sidebar />

      <main
        className="flex-1 flex flex-col overflow-hidden relative"
        style={{
          background: 'linear-gradient(155deg,#F3EDFF 0%,#FDEFF6 40%,#EAF5FF 75%,#EAFBF4 100%)',
        }}
      >
        {/* Ambient background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div
            className="absolute rounded-full"
            style={{
              top: '-90px', right: '60px', width: '360px', height: '360px',
              background: 'radial-gradient(circle,rgba(232,91,158,.30),transparent 70%)',
              filter: 'blur(14px)',
              animation: 'pmDrift 15s ease-in-out infinite',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              bottom: '-120px', left: '20px', width: '400px', height: '400px',
              background: 'radial-gradient(circle,rgba(53,182,240,.28),transparent 70%)',
              filter: 'blur(16px)',
              animation: 'pmDrift 19s ease-in-out 2s infinite reverse',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              top: '40%', right: '-60px', width: '300px', height: '300px',
              background: 'radial-gradient(circle,rgba(245,195,59,.26),transparent 70%)',
              filter: 'blur(14px)',
              animation: 'pmDrift 17s ease-in-out 1s infinite',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              top: '20%', left: '35%', width: '260px', height: '260px',
              background: 'radial-gradient(circle,rgba(181,139,240,.24),transparent 70%)',
              filter: 'blur(16px)',
              animation: 'pmDrift 21s ease-in-out infinite',
            }}
          />
          <Sparkle weight="fill" size={16} className="absolute text-[#F5C33B]"
            style={{ top: '120px', left: '22%', animation: 'pmSparkFloat 5s ease-in-out infinite' }} />
          <Star weight="fill" size={11} className="absolute text-[#E85B9E]"
            style={{ top: '260px', right: '22%', animation: 'pmSparkFloat 6s ease-in-out 1.5s infinite' }} />
          <Sparkle weight="fill" size={13} className="absolute text-[#35B6F0]"
            style={{ bottom: '180px', left: '14%', animation: 'pmSparkFloat 5.5s ease-in-out 0.8s infinite' }} />
          <StarFour weight="fill" size={18} className="absolute text-[#B58BF0]"
            style={{ top: '52%', left: '55%', animation: 'pmSparkFloat 7s ease-in-out 2.2s infinite' }} />
          <Sparkle weight="fill" size={15} className="absolute text-[#F5C33B]"
            style={{ bottom: '120px', right: '16%', animation: 'pmSparkFloat 6.2s ease-in-out 3s infinite' }} />
          <Star weight="fill" size={9} className="absolute text-[#5FE0A8]"
            style={{ top: '180px', left: '70%', animation: 'pmSparkFloat 5.8s ease-in-out 2.6s infinite' }} />
        </div>

        <Header />

        <div className="relative z-[1] flex-1 overflow-y-auto px-[34px] pt-[30px] pb-[60px]">
          <ActiveScreen />
        </div>
      </main>

      {state.showOnboard && <OnboardingModal />}
      {state.toast && <Toast />}
    </div>
  )
}
