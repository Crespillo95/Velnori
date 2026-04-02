import { Card } from "@/components/ui/card";

export function DataTable({
  title,
  columns,
  rows
}: {
  title: string;
  columns: string[];
  rows: Array<Array<string>>;
}) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-black/10 px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6f8396]">
          Registro
        </p>
        <h3 className="mt-2 font-display text-3xl text-[#10263b]">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="admin-table min-w-full text-left text-sm">
          <thead className="bg-[#f5f9fc]">
            <tr>
              {columns.map((column) => (
                <th key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row, index) => (
                <tr key={`${title}-${index}`}>
                  {row.map((cell, cellIndex) => (
                    <td className="text-[#193754]" key={`${title}-${index}-${cellIndex}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-6 py-8 text-[#5f7589]" colSpan={columns.length}>
                  Sin registros todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
