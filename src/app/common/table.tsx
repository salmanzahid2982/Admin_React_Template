import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";


type DataTableProps<T extends object> = {
  columns: ColumnDef<T, any>[];
  data: T[];
  loading?: boolean;
  error?: string | null;

};

export function DataTable<T extends object>({
  columns,
  data,
  loading,
  error,

}: DataTableProps<T>) {

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });



  if (loading) return <span className='spinner-border spinner-border-sm align-middle ms-2'  style={{ width: "3rem", height: "3rem"}}></span>
  
  if (error) return <p>{error}</p>;

  return (
    <table className="w-full border border-gray-300 border-collapse">
      <thead className="bg-gray-100">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                className="border border-gray-300 px-4 py-2 text-left"
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className="hover:bg-gray-50">
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="border border-gray-300 px-4 py-2">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

}

