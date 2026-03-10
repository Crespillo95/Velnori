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
        <h3 className="font-display text-3xl">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-black/[0.03] text-black/55">
            <tr>
              {columns.map((column) => (
                <th className="px-6 py-4 font-medium" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row, index) => (
                <tr className="border-t border-black/6" key={`${title}-${index}`}>
                  {row.map((cell, cellIndex) => (
                    <td className="px-6 py-4 text-black/70" key={`${title}-${index}-${cellIndex}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-6 py-8 text-black/50" colSpan={columns.length}>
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
