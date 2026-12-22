import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const assets = '/assets'
const semibold = 'font-semibold-face font-[590]'
const textButton = `${semibold} cursor-pointer rounded-md text-violet-ink hover:underline`
const primary = `${semibold} h-[52px] w-full cursor-pointer rounded-[26px] border border-[#d4c4ffe6] bg-linear-to-b from-[#8156eb] via-[#6c40d7] via-[43%] to-[#5729c3] text-[16px] leading-[22px] text-white shadow-[0_5px_13px_#6328cc40,inset_0_1px_5px_#ffffff42] hover:brightness-105 active:brightness-95 focus-visible:outline-violet-ink`
const providers = [
  { name: 'Google', icon: '6716e8f0e234eba6.svg', mark: 'G' },
  { name: 'Apple', icon: 'e70ff282ca7e6d64.svg', mark: 'A' },
] as const
const benefits = [
  { name: 'Nearby stores', copy: 'See what’s close to you.', icon: 'added4f3bbc17de3.svg', mark: '⌂' },
  { name: 'Personal offers', copy: 'Discover deals at nearby stores.', icon: 'dddd19b599e9e2f6.svg', mark: '◇' },
  { name: 'Easy navigation', copy: 'Get directions to stores and parking.', icon: '6abeb4938db75c8d.svg', mark: '↗' },
] as const
type View = 'login' | 'signup' | 'location'
type Provider = (typeof providers)[number]['name']
type Overlay = 'recovery' | Provider

function Asset({ file, fallback, logo = false }: { file: string; fallback: string; logo?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className={`${semibold} text-violet-ink`} aria-hidden={!logo}>{fallback}</span>
  ) : (
    <img
      className={logo ? 'h-full w-full object-contain' : 'block max-w-none'}
      src={`${assets}/${file}`}
      alt={logo ? fallback : ''}
      onError={() => setFailed(true)}
    />
  )
}

function Brand({ large = false }: { large?: boolean }) {
  return (
    <div className={`grid shrink-0 place-items-center ${large ? 'h-[84px] w-[210px]' : 'h-[48px] w-[144px]'}`}>
      <Asset file="bac5649591837072.png" fallback="OKEN by WovVTech" logo />
    </div>
  )
}

function Field({ name, id = name, label, placeholder, autoComplete, type = 'text', compact = false, children }: {
  name: string
  id?: string
  label: string
  placeholder: string
  autoComplete: string
  type?: string
  compact?: boolean
  children?: ReactNode
}) {
  return (
    <div className="grid gap-[6px]">
      <label htmlFor={id} className={`${semibold} text-[14px] leading-[19px]`}>{label}</label>
      <div className={`flex items-center rounded-[16px] border border-rule bg-[#f9f7fc] focus-within:border-violet-ink ${compact ? 'h-[48px]' : 'h-[50px]'} ${children ? 'pr-1' : ''}`}>
        <input
          id={id}
          name={name}
          type={type}
          required
          autoComplete={autoComplete}
          placeholder={placeholder}
          onInput={(event) => event.currentTarget.setCustomValidity('')}
          className="h-full min-w-0 flex-1 rounded-[15px] pl-[15px] pr-2 font-regular text-[15px] leading-[21px] placeholder:text-[#6b6378] focus-visible:outline-offset-[-2px] focus-visible:outline-violet-ink"
        />
        {children}
      </div>
    </div>
  )
}

function validateContact(form: HTMLFormElement) {
  const input = form.elements.namedItem('contact') as HTMLInputElement
  const value = input.value.trim()
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  const digits = value.replace(/\D/g, '')
  const phone = /^\+?[\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
  if (email || phone) return true
  input.setCustomValidity('Enter a valid email address or phone number.')
  input.reportValidity()
  return false
}

export default function App() {
  const [view, setView] = useState<View>('login')
  const [reveal, setReveal] = useState(false)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const [recoveryComplete, setRecoveryComplete] = useState(false)
  const [notice, setNotice] = useState('')
  const [locationChoice, setLocationChoice] = useState<'allowed' | 'skipped' | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const focusHeading = useRef(false)
  const signup = view === 'signup'

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus()
      focusHeading.current = false
    }
  }, [view, locationChoice])

  useEffect(() => {
    const dialog = dialogRef.current
    if (overlay && dialog && !dialog.open) dialog.showModal()
  }, [overlay])

  function navigate(next: View, message = '') {
    if (next === view) return
    dialogRef.current?.close()
    setNotice(message)
    setReveal(false)
    setLocationChoice(null)
    focusHeading.current = true
    setView(next)
  }

  function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validateContact(event.currentTarget)) return
    navigate(signup ? 'login' : 'location', signup ? 'Sign-up preview complete. No account was created.' : '')
  }

  function openOverlay(next: Overlay) {
    setRecoveryComplete(false)
    setOverlay(next)
  }

  function completeLocation(choice: 'allowed' | 'skipped') {
    focusHeading.current = true
    setLocationChoice(choice)
  }

  return (
    <main className="min-h-dvh w-full bg-white px-[clamp(16px,6.67vw,26px)] pb-8 font-regular font-normal text-ink">
      {view === 'location' ? (
        <section className="relative isolate mx-auto flex w-full max-w-[460px] flex-col items-center pt-[clamp(42px,10.55dvh,89px)]">
          <div aria-hidden className="pointer-events-none absolute -inset-x-[clamp(16px,6.67vw,26px)] top-[63px] -z-10 h-[515px] bg-[radial-gradient(ellipse_54%_50%_at_center,#c9b3ff65_0%,#e7deff6c_44%,transparent_100%)]" />
          <div className="grid h-[120px] place-items-center"><Brand large /></div>
          <h1 ref={heading} tabIndex={-1} className="mt-[23px] text-center font-bold-face text-[36px] leading-[42px] font-bold tracking-[-1.45px]">
            {locationChoice ? 'You’re ready to explore.' : 'Find your mall faster.'}
          </h1>
          <p className="mt-[9px] px-[3px] text-center text-[16px] leading-[23px] text-muted">
            {locationChoice === 'allowed' ? 'Location access was simulated. No location was collected.' : locationChoice === 'skipped' ? 'You continued without sharing your location.' : 'Use your location to find nearby stores, see local offers, and get directions to parking.'}
          </p>
          {locationChoice ? (
            <button className={`${primary} mt-10`} onClick={() => navigate('login')}>Back to log in</button>
          ) : (
            <>
              <ul className="mt-[clamp(24px,7.35dvh,62px)] w-full rounded-[28px] border border-[#e5d9f3] bg-linear-to-b from-[#fcfaff29] to-[#f6f0fd29] px-[15px] py-2 shadow-[0_5px_16px_#644b8b14]">
                {benefits.map(({ name, copy, icon, mark }) => (
                  <li key={name} className="relative flex items-center gap-3 py-[11px] [&+li]:before:absolute [&+li]:before:inset-x-0 [&+li]:before:top-0 [&+li]:before:ml-[54px] [&+li]:before:h-px [&+li]:before:bg-[#e6dded]">
                    <span className="grid size-[42px] shrink-0 place-items-center rounded-[14px] border border-[#fdfbffde] bg-linear-to-b from-[#f0e8ff] to-[#e8dcfc]"><Asset file={icon} fallback={mark} /></span>
                    <div className="grid gap-px">
                      <p className={`${semibold} text-[16px] leading-[21px]`}>{name}</p>
                      <p className="text-[14px] leading-[19px] text-muted">{copy}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-[clamp(24px,7.35dvh,62px)] w-full text-center">
                <button className={primary} onClick={() => completeLocation('allowed')}>Allow location access</button>
                <button className={`${textButton} h-[49px] w-full text-[16px] leading-[22px]`} onClick={() => completeLocation('skipped')}>Not now</button>
                <p className="mt-[5px] text-[13px] leading-[18px] text-muted">You can change this anytime in Settings.</p>
              </div>
            </>
          )}
        </section>
      ) : (
        <section className={`relative isolate mx-auto w-full max-w-[460px] ${signup ? 'pt-[clamp(28px,9.12dvh,77px)]' : 'pt-[clamp(32px,9.6dvh,81px)]'}`}>
          <div aria-hidden className="pointer-events-none absolute -inset-x-[10px] top-[clamp(5px,6.4dvh,54px)] -z-10 h-[270px] bg-[radial-gradient(ellipse_54%_50.5%_at_center,#c9b3ff6e_0%,#e7deff75_44%,transparent_100%)]" />
          <header className={`flex flex-col items-center text-center ${signup ? 'pb-[23px]' : 'pb-[27px]'}`}>
            <Brand />
            <h1 ref={heading} tabIndex={-1} className="mt-[15px] font-bold-face text-[40px] leading-[46px] font-bold tracking-[-1.75px]">
              {signup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-1 text-[15px] leading-[22px] text-muted">{signup ? 'Sign up to get started.' : 'Log in to pick up where you left off.'}</p>
          </header>

          <div role="group" aria-label="Account access" className="flex h-[48px] items-center gap-1 rounded-[24px] border border-[#dcd0f2e6] bg-[#e9e0f8a8] p-1">
            {([{ id: 'login', label: 'Log in' }, { id: 'signup', label: 'Sign up' }] as const).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => navigate(id)}
                className={`relative h-[44px] min-w-0 flex-1 cursor-pointer rounded-[22px] text-[14px] leading-5 before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-[2px] before:rounded-[20px] ${view === id ? `${semibold} text-violet-ink before:border before:border-white before:bg-[#ffffffab] before:shadow-[0_2px_6px_#583e7921]` : 'font-medium-face font-[510] text-muted hover:underline'}`}
              >
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          {notice && <p role="status" className="mt-3 rounded-xl bg-[#f4effd] px-3 py-2 text-[14px] leading-5 text-violet-ink">{notice}</p>}

          <form key={view} onSubmit={submitCredentials}>
            <div className={`grid ${signup ? 'gap-[10px] pt-[18px]' : 'gap-3 pt-[21px]'}`}>
              {signup && <Field name="name" label="Full name" placeholder="Enter your full name" autoComplete="name" compact />}
              <Field name="contact" label="Email or phone" placeholder="Enter your email or phone" autoComplete="username" compact={signup} />
              <Field name="password" label="Password" placeholder={signup ? 'Create a password' : 'Enter your password'} autoComplete={signup ? 'new-password' : 'current-password'} type={reveal ? 'text' : 'password'} compact={signup}>
                <button type="button" aria-label="Show password" aria-pressed={reveal} aria-controls="password" onClick={() => setReveal(!reveal)} className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-[#eee8f8]">
                  <Asset file="cb0bd906cc340112.svg" fallback="◉" />
                  {reveal && <span aria-hidden className="absolute h-[1.5px] w-[19px] rotate-45 rounded-full bg-current ring-1 ring-[#f9f7fc]" />}
                </button>
              </Field>
            </div>
            {!signup && (
              <div className="flex h-11 justify-end">
                <button type="button" className={`${textButton} pb-1 text-[14px] leading-5`} onClick={() => openOverlay('recovery')}>Forgot password?</button>
              </div>
            )}
            <button type="submit" className={`${primary} ${signup ? 'mt-[14px]' : ''}`}>{signup ? 'Create account' : 'Log in'}</button>
          </form>

          <div className={`grid ${signup ? 'gap-2 pt-[13px]' : 'gap-[10px] pt-[17px]'}`}>
            <div className="flex items-center gap-[13px] font-medium-face text-[13px] leading-5 font-[510] text-muted">
              <span className="h-px flex-1 bg-rule" />or<span className="h-px flex-1 bg-rule" />
            </div>
            {providers.map(({ name, icon, mark }) => (
              <button key={name} type="button" onClick={() => openOverlay(name)} className={`${semibold} flex h-[48px] cursor-pointer items-center justify-center gap-[9px] rounded-[24px] border border-[#dad3e4] bg-white px-3 text-[15px] leading-[21px] hover:bg-[#f9f7fc]`}>
                <span className="grid size-5 shrink-0 place-items-center"><Asset file={icon} fallback={mark} /></span>
                Continue with {name}
              </button>
            ))}
          </div>

          <footer className={`flex flex-wrap items-center justify-center gap-[5px] text-[14px] leading-[21px] text-muted ${signup ? 'mt-1' : 'mt-2'}`}>
            <span>{signup ? 'Already have an account?' : 'New here?'}</span>
            <button type="button" className={`${textButton} min-h-11`} onClick={() => navigate(signup ? 'login' : 'signup')}>{signup ? 'Log in' : 'Sign up'}</button>
          </footer>
        </section>
      )}

      <dialog ref={dialogRef} onClose={() => setOverlay(null)} aria-labelledby="overlay-title" className="m-auto w-[calc(100%_-_32px)] max-w-[380px] rounded-[28px] border border-rule bg-white p-6 text-ink shadow-xl backdrop:bg-[#201a3055]">
        {overlay && (
          <>
            <h2 id="overlay-title" className="font-bold-face text-[24px] leading-8 font-bold">
              {overlay === 'recovery' ? 'Reset your password' : `Continue with ${overlay}`}
            </h2>
            {overlay === 'recovery' ? (
              recoveryComplete ? (
                <div className="mt-3 grid gap-5">
                  <p role="status" className="text-[15px] leading-[22px] text-muted">Reset preview complete. No email or text message was sent.</p>
                  <button type="button" className={primary} ref={(button) => button?.focus()} onClick={() => dialogRef.current?.close()}>Done</button>
                </div>
              ) : (
                <form className="mt-3 grid gap-4" onSubmit={(event) => {
                  event.preventDefault()
                  if (validateContact(event.currentTarget)) setRecoveryComplete(true)
                }}>
                  <p className="text-[15px] leading-[22px] text-muted">Enter an email or phone number to preview the recovery flow.</p>
                  <Field name="contact" id="recovery-contact" label="Email or phone" placeholder="Enter your email or phone" autoComplete="username" />
                  <button type="submit" className={primary}>Preview reset</button>
                </form>
              )
            ) : (
              <div className="mt-3 grid gap-5">
                <p className="text-[15px] leading-[22px] text-muted">This preview won’t connect to {overlay} or ask for your credentials.</p>
                <button type="button" className={primary} onClick={() => navigate('location')}>Continue in demo</button>
              </div>
            )}
            {!recoveryComplete && <button type="button" className={`${textButton} mt-1 min-h-11 w-full text-[14px]`} onClick={() => dialogRef.current?.close()}>Cancel</button>}
          </>
        )}
      </dialog>
    </main>
  )
}
