import {
  type ColumnDef, tableFeatures, rowSortingFeature, createSortedRowModel,
  sortFns, useTable
} from '@tanstack/react-table'

type Reading = { id: string; volume: number }
const features = tableFeatures({rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns})
const columns: ColumnDef<typeof features, Reading>[] = [
  { accessorKey:'volume', header:'Volume (Nm³)', sortDescFirst:false }
]
export function Readings({ data }: { data: Reading[] }) {
  const table = useTable({features, columns, data, getRowId: row => row.id})
  return <table>
    <caption>Station volume</caption>
    <thead>{table.getHeaderGroups().map(group => <tr key={group.id}>
      {group.headers.map(h => {
        const sorted = h.column.getIsSorted()
        return <th key={h.id} scope="col"
          aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}>
          <button type="button" onClick={h.column.getToggleSortingHandler()}>
            <table.FlexRender header={h} /> {sorted === 'asc' ? '↑' : sorted === 'desc' ? '↓' : ''}
          </button>
        </th>
      })}
    </tr>)}</thead>
    <tbody>{table.getRowModel().rows.map(row =>
      <tr key={row.id}>{row.getAllCells().map(cell =>
        <td key={cell.id}><table.FlexRender cell={cell} /></td>
      )}</tr>)}
      {!data.length && <tr><td>No records</td></tr>}
    </tbody>
  </table>
}
