import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader.jsx'
import HelpBlock from '../components/content/HelpBlock.jsx'
import { Adinkra, SYMBOLS } from '../components/layout/Adinkra.jsx'
import { SECTIONS } from '../components/layout/SectionMarker.jsx'

function Part({ title, children }) {
  return (
    <section className="mb-9">
      <h2 className="mb-3 text-2xl">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHeader tone="ink" title="About SAFEN" intro="Safety, Access, Freedom and Empowerment Network. Information and support for women and girls in Ghana." />
      <div className="mx-auto max-w-3xl px-5 py-8">
        <Part title="What SAFEN is">
          <p>SAFEN is a free website that helps women and girls in Ghana stay safe, know their rights and find help. It brings emergency numbers, plain-language guides, health information and opportunities together in one place.</p>
          <p>It is made to work on a phone, on a slow connection and without an account. You do not have to sign up or give your name.</p>
        </Part>

        <Part title="Who it is for">
          <p>It is for any woman or girl who feels unsafe, has been hurt, or wants to know where she stands. It is also for friends and family who want to help someone. You do not need to be sure that what happened was a crime to look for help here.</p>
          <p>Whatever has happened, it is not your fault.</p>
        </Part>

        <Part title="What you can find here">
          <ul className="space-y-3">
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <Link to={s.path} className="flex min-h-[48px] items-start gap-3 rounded-xl bg-white p-3 shadow-sm">
                  <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${s.bg} ${s.fg}`}><Adinkra name={s.symbol} size={22} strokeWidth={8} /></span>
                  <span><span className="block font-bold">{s.label}</span><span className="block">{BLURB[s.key]}</span></span>
                </Link>
              </li>))}
          </ul>
          <p>You can also <Link className="font-bold underline" to="/assistant">ask the assistant</Link> a question.</p>
        </Part>

        <Part title="How we keep it reliable">
          <p>Phone numbers, organisations, guides and opportunities are shown only after a reviewer has checked them against official sources. Each one shows the date it was last checked.</p>
          <p>If something is wrong, out of date or missing, please <Link className="font-bold underline" to="/feedback">tell us</Link>. We read every message and correct mistakes. A wrong phone number can cost someone time in an emergency, so we take those seriously.</p>
          <p>Laws and services change. This site gives general information. It is not legal or medical advice and it cannot replace the police, a doctor, a lawyer or a court. For advice about your own situation, contact the Legal Aid Commission or a lawyer.</p>
        </Part>

        <Part title="The assistant">
          <p>The assistant answers only from the pages on this site. If the answer is not here, it says so, and it does not guess. It is not a lawyer, a doctor or a counsellor, and it can make mistakes, so check anything important with the sources it points you to. Your chats are not saved.</p>
          <p>In an emergency, call <a className="font-bold underline" href="tel:112">112</a>. Do not wait for a reply from the assistant.</p>
        </Part>

        <Part title="Your privacy and safety">
          <p>We do not ask for your name, phone number or location. Feedback is anonymous. To make pages open quickly, your phone keeps a saved copy of the public pages you have opened. Read more on the <Link className="font-bold underline" to="/privacy">Privacy page</Link>.</p>
          <p><strong>Quick exit.</strong> The red bar at the top has a Quick exit button. Tap it, or press Escape twice on a keyboard, and you leave SAFEN at once for another website.</p>
          <p>Quick exit does not erase your browser history. If someone else may check your phone, use a private or incognito window, or clear your history yourself. Someone who is watching your phone may still see that you visited. If that worries you, use a phone or computer they cannot reach, for example at a friend's home, a library or a clinic.</p>
        </Part>

        <Part title="The symbols">
          <p>The shapes on this site are Adinkra, traditional symbols of the Akan people of Ghana. Each section has its own:</p>
          <ul className="space-y-2">
            {SECTIONS.map((s) => (
              <li key={s.key} className="flex items-start gap-3">
                <Adinkra name={s.symbol} size={32} strokeWidth={7} className="mt-0.5 shrink-0" />
                <span><strong>{SYMBOLS[s.symbol].name}</strong> for {s.label}. {SYMBOLS[s.symbol].meaning}</span>
              </li>))}
          </ul>
        </Part>

        <HelpBlock />
      </div>
    </>
  )
}

const BLURB = {
  safety: 'How to recognise danger, stay safer, make a plan and help someone else.',
  health: 'Women’s health information from trusted sources.',
  rights: 'Your rights under Ghanaian law, in plain language.',
  opportunities: 'Checked scholarships, jobs, training and programmes for women.',
  resources: 'Guides, articles and official links.',
  emergency: 'Emergency numbers and organisations that can help.',
}
