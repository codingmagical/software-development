import { useState } from 'react'
import { DayPicker, type DateRange } from '@daypicker/react'
import { enUS } from '@daypicker/react/locale'
import '@daypicker/react/style.css'

export function Period({ start }: { start: Date }) {
  const [range, setRange] = useState<DateRange>()
  return <>
    <DayPicker mode="range" locale={enUS} selected={range} onSelect={setRange}
      defaultMonth={start} disabled={{before:start}} min={1} max={6} excludeDisabled />
    <button type="button" disabled={!range?.from} onClick={() => setRange(undefined)}>Clear dates</button>
    <button type="button" disabled={!range?.from || !range.to}>Apply range</button>
  </>
}
