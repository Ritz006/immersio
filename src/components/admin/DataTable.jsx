export default function DataTable({ columns, rows, rowKey = 'id' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-[11px] font-bold tracking-[0.14em] text-zinc-500 uppercase">
            {columns.map((col) => (
              <th key={col.key} className="px-3 py-3 font-bold">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]} className="border-b border-white/5 hover:bg-white/[0.03]">
              {columns.map((col) => (
                <td key={col.key} className="px-3 py-3.5 align-middle text-zinc-200">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
