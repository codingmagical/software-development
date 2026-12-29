import { useState } from 'react'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { arrayMove, move } from '@dnd-kit/helpers'

type Item = { id: string; name: string }
function Row({item, index, total, shift}: {
  item: Item; index: number; total: number; shift: (delta: number) => void
}) {
  const { ref, handleRef } = useSortable({id:item.id, index})
  return <li ref={ref}>
    <button type="button" ref={handleRef} style={{touchAction:'none'}}
      aria-label={'Drag ' + item.name}>{item.name}</button>
    <button type="button" disabled={!index} aria-label={'Move up ' + item.name} onClick={() => shift(-1)}>Move up </button>
    <button type="button" disabled={index === total-1} aria-label={'Move down ' + item.name} onClick={() => shift(1)}>Move down </button>
  </li>
}

export function Queue() {
  const [items, setItems] = useState<Item[]>([{id:'a',name:'Metering'}, {id:'b',name:'Review'}])
  return <DragDropProvider onDragEnd={e => {
    if (!e.canceled) setItems(current => move(current, e))
  }}>
    <ol aria-label="Task order">{items.map((item, i) =>
      <Row key={item.id} item={item} index={i} total={items.length}
        shift={delta => setItems(current => arrayMove(current, i, i+delta))} />
    )}</ol>
  </DragDropProvider>
}
