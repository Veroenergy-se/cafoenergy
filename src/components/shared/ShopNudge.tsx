import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function ShopNudge() {
  const { t } = useTranslation()
  return (
    <section data-tone="orange" className="text-fg py-14">
      <div className="page-container flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="font-display uppercase leading-none text-[clamp(1.6rem,3.4vw,2.6rem)]">{t('promo.nudge.title')}</p>
          <p className="mt-2 font-accent text-[clamp(15px,1.3vw,18px)]">{t('promo.nudge.body')}</p>
        </div>
        <Link
          to="/shop"
          className="shrink-0 inline-block bg-brown text-off-white px-7 py-5 font-accent text-sm uppercase tracking-[0.14em] font-semibold hover:-translate-y-0.5 transition-transform"
        >
          {t('promo.nudge.cta')} →
        </Link>
      </div>
    </section>
  )
}
