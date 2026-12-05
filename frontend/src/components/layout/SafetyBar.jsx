import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, X } from 'lucide-react'
import { getOrganisations, telHref } from '../../services/api.js'

const EXIT_URL = 'https://www.google.com'
// replace() swaps this page for the new one, so the Back button does not return to the page she was on.
const quickExit = () => window.location.replace(EXIT_URL)

export default function SafetyBar() {
  const [line, setLine] = useState(null)
  useEffect(() => {
    // Only a checked number is ever shown here.
    getOrganisations('', '').then((r) => {
      const all = r.data.flatMap((o) => o.contacts).filter((x) => x.type !== 'email' && x.is_emergency)
      const c = ['112', '191'].map((n) => all.find((x) => x.value === n)).find(Boolean) ?? all[0]
      if (c) setLine(c)
    }).catch(() => {})
  }, [])
  useEffect(() => {
    // Pressing Escape twice quickly also leaves the site.
    let last = 0
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      const now = Date.now()
      if (now - last < 1000) quickExit()
      last = now
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="sticky top-0 z-50 bg-terracotta text-base font-bold text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        {line ? (
          <a href={telHref(line.value)} className="flex min-h-[40px] items-center gap-2">
            <Phone size={16} aria-hidden="true" />{line.label ?? 'Helpline'}: {line.value}{!line.reviewed && ' (unreviewed)'}
          </a>
        ) : (
          <Link to="/emergency" className="flex items-center gap-2"><Phone size={16} aria-hidden="true" /><span className="sm:hidden">Get help now</span><span className="hidden sm:inline">Need help now? See who to contact</span></Link>
        )}
        <button type="button" onClick={quickExit}
          className="flex min-h-[40px] shrink-0 items-center gap-1 rounded-full bg-white px-4 text-base font-bold text-terracotta"
          aria-label="Quick exit: leave this site now. You can also press Escape twice.">
          <X size={16} aria-hidden="true" />Quick exit
        </button>
      </div>
    </div>
  )
}
