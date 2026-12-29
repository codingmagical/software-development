import { useEffect, useRef } from 'react'
import { Command } from 'cmdk'

// Mount once. Replace the native dialog with the project's accessible modal if available.
export function Commands({ run }: { run: (key: string) => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  function show() {
    if (!modal.current || modal.current.open) return
    modal.current.showModal()
    search.current?.focus()
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.defaultPrevented || e.repeat || e.isComposing || e.altKey || e.shiftKey ||
          !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return
      if (modal.current?.open) {
        e.preventDefault()
        modal.current.close()
        return
      }
      if (e.target instanceof HTMLElement &&
          (e.target.isContentEditable || e.target.closest('input,textarea,select,[role="textbox"]'))) return
      e.preventDefault()
      show()
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [])
  return <>
    <button type="button" onClick={show} aria-haspopup="dialog">搜索功能</button>
    <dialog ref={modal} aria-label="快捷命令">
      <button type="button" onClick={() => modal.current?.close()}>关闭</button>
      <Command label="查找功能" loop>
        <Command.Input ref={search} placeholder="输入功能名称" />
        <Command.List>
          <Command.Empty>没有匹配项</Command.Empty>
          {['站场总览', '下载日报'].map(label =>
            <Command.Item key={label} value={label} onSelect={() => {
              modal.current?.close()
              run(label)
            }}>{label}</Command.Item>)}
        </Command.List>
      </Command>
    </dialog>
  </>
}
