import { useState } from 'react'
import {
  autoUpdate, flip, offset, shift, useFloating, useClick, useDismiss, useRole,
  useInteractions, FloatingFocusManager, FloatingPortal
} from '@floating-ui/react'

export function Details() {
  const [open, setOpen] = useState(false)
  const { refs, floatingStyles, context } = useFloating({
    open, onOpenChange: setOpen, placement: 'bottom-start',
    middleware: [offset(8), flip({padding: 8}), shift({padding: 8})],
    whileElementsMounted: autoUpdate
  })
  const click = useClick(context)
  const dismiss = useDismiss(context)
  const role = useRole(context, {role: 'dialog'})
  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss, role])
  return <>
    <button type="button" ref={refs.setReference} {...getReferenceProps()}>About this metric</button>
    {open && <FloatingPortal>
      <FloatingFocusManager context={context} modal={false}>
        <div ref={refs.setFloating} className="metric-note"
          style={{...floatingStyles, maxWidth:'calc(100vw - 16px)', maxHeight:'calc(100dvh - 16px)', overflow:'auto'}}
          {...getFloatingProps({'aria-label':'Reporting period'})}>
          Times are local to the station.
          <button type="button" onClick={() => setOpen(false)}>Got it</button>
        </div>
      </FloatingFocusManager>
    </FloatingPortal>}
  </>
}
