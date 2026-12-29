import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'

const HIDDEN_ON = ['/shop', '/checkout']
const SHOW_AFTER_PX = 480

export default function StickyShopBar() {
  const { t } = useTranslation()
  const location = useLocation()
  const [pastThreshold, setPastThreshold] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    setDismissed(false)
    setPastThreshold(false)
  }, [location.pathname])

  useEffect(() => {
    function onScroll() {
      setPastThreshold(window.scrollY > SHOW_AFTER_PX)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hidden = HIDDEN_ON.includes(location.pathname)
  const visible = pastThreshold && !dismissed && !hidden

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="fixed bottom-0 inset-x-0 z-50 bg-brown text-off-white"
        >
          <div className="page-container flex items-center justify-between gap-4 py-3.5">
            <p className="font-accent text-sm sm:text-base leading-snug">{t('promo.sticky.body')}</p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/shop"
                className="inline-block bg-caforange text-brown px-5 py-2.5 font-accent text-xs sm:text-sm uppercase tracking-[0.12em] font-semibold hover:-translate-y-0.5 transition-transform"
              >
                {t('promo.sticky.cta')} →
              </Link>
              <button
                onClick={() => setDismissed(true)}
                aria-label="Dismiss"
                className="w-8 h-8 flex items-center justify-center text-off-white/50 hover:text-off-white transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
