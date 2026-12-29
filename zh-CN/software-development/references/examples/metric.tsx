import NumberFlow from '@number-flow/react'

export function Count({ value }: { value: number | null }) {
  if (value == null || !Number.isFinite(value)) return <span>暂无数据</span>
  return <span style={{fontVariantNumeric:'tabular-nums'}}>
    <NumberFlow value={value} locales="zh-CN" format={{maximumFractionDigits: 0}}
      respectMotionPreference suffix=" 次" />
  </span>
}
