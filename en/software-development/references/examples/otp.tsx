import { useState } from 'react'
import { OTPInput, REGEXP_ONLY_DIGITS } from 'input-otp'

export function Verification({verify, pending}: {verify: (value:string) => void; pending:boolean}) {
  const [code,setCode] = useState('')
  return <form onSubmit={e => {
    e.preventDefault()
    if (!pending && code.length === 6) verify(code)
  }}>
    <OTPInput aria-label="Six-digit code" autoComplete="one-time-code" inputMode="numeric"
      maxLength={6} pattern={REGEXP_ONLY_DIGITS} value={code} onChange={setCode}
      disabled={pending} pasteTransformer={text => text.replace(/[\s-]/g,'')}
      render={({slots}) => <div className="code-slots" aria-hidden="true">
        {slots.map((s,i) => <span key={i} data-active={s.isActive}>{s.char ?? '·'}</span>)}
      </div>} />
    <button disabled={pending || code.length !== 6} type="submit">Verify</button>
  </form>
}
