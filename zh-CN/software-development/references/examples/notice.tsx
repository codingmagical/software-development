import { useState } from 'react'
import { Toaster, toast } from 'sonner'

// Mount Notifications once in the layout. Use the existing notification host when present.
export function Notifications() {
  return <Toaster closeButton position="top-center" visibleToasts={3} />
}
export function Save({ save }: { save: () => Promise<void> }) {
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState(false)
  async function submit() {
    if (busy) return
    setBusy(true)
    setFailure(false)
    const task = Promise.resolve().then(save)
    toast.promise(task, { loading: '正在保存', success: '保存成功', error: '保存失败' })
    try { await task } catch { setFailure(true) } finally { setBusy(false) }
  }
  return <>
    <button type="button" disabled={busy} onClick={submit}>保存</button>
    {failure && <p>更改尚未保存，请重试。</p>}
  </>
}
