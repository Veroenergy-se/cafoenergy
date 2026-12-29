import { useState } from 'react'
import { useTranslation } from 'react-i18next'

type Props = {
  email: string
  className?: string
}

// A mailto: link that also copies the address to the clipboard, since a
// visitor with no default mail app configured sees nothing happen otherwise.
export default function EmailLink({ email, className }: Props) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleClick = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  return (
    <a href={`mailto:${email}`} onClick={handleClick} className={className}>
      {copied ? t('common.copied') : email}
    </a>
  )
}
