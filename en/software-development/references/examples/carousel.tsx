import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

export function Gallery({ titles }: { titles: string[] }) {
  const [ref, api] = useEmblaCarousel({
    loop: false, breakpoints: {'(prefers-reduced-motion: reduce)': {duration: 0}}
  })
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!api) return
    const sync = () => setIndex(api.selectedScrollSnap())
    sync()
    api.on('select', sync).on('reInit', sync)
    return () => { api.off('select', sync).off('reInit', sync) }
  }, [api])
  if (!titles.length) return <p>No images</p>
  return <section aria-label="Gallery" aria-roledescription="carousel">
    <div ref={ref} style={{overflow:'hidden'}}>
      <div style={{display:'flex', touchAction:'pan-y pinch-zoom'}}>
        {titles.map((title, i) => <div key={i} aria-hidden={i !== index}
          style={{flex:'0 0 100%', minWidth:0}}>{title}</div>)}
      </div>
    </div>
    <button type="button" disabled={!api || index === 0} onClick={() => api?.scrollPrev()}>Previous</button>
    <span aria-live="polite">{index + 1} / {titles.length}</span>
    <button type="button" disabled={!api || index >= titles.length - 1} onClick={() => api?.scrollNext()}>Next</button>
  </section>
}
