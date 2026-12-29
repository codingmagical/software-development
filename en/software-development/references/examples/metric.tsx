import NumberFlow from '@number-flow/react'

export function Count({ value }: { value: number | null }) {
  if (value == null || !Number.isFinite(value)) return <span>No data</span>
  return <span style={{fontVariantNumeric:'tabular-nums'}}>
    <NumberFlow value={value} locales="en-US" format={{maximumFractionDigits: 0}}
      respectMotionPreference suffix=" events" />
  </span>
}
