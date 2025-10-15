let structure = null;

function TableEngine({
        tableStructure,
        tableClassName,
        defCellClassName,
        rowClassName,
        tableRows,
}) {
        structure = tableStructure;

        const tableHeader = (
                <thead>
                        <tr className={rowClassName}>
                                {tableStructure.map((col, i) => (
                                        <th key={col.accessor || i} className="font-bold text-lg py-3">
                                                {col.header}
                                        </th>
                                ))}
                        </tr>
                </thead>
        );
        let tableBody = null;
        if (tableRows)
                tableBody = (
                        <tbody>
                                {tableRows.map((row, i) => (
                                        <TableRow
                                                key={row.id}
                                                row={row}
                                                tdDefClassName={defCellClassName}
                                                trClassName={i === tableRows.length - 1 ? "" : rowClassName}
                                        />
                                ))}
                        </tbody>
                );

        return (
                <table className={`table ${tableClassName ? tableClassName : ""}`}>
                        {tableHeader}
                        {tableBody}
                </table>
        );
}

function TableRow({ row, tdDefClassName, trClassName }) {
        const rowData = structure.map((col, i) => {
                const value = row[col.accessor];
                const content = col.render ? col.render(value, row) : value;
                const cellStyle = `${tdDefClassName ? tdDefClassName : ""} ${col.className ? col.className : ""}`;

                return (
                        <td key={col.accessor || i} className={cellStyle}>
                                {content}
                        </td>
                );
        });

        return (
                <tr key={row.id} className={trClassName}>
                        {rowData}
                </tr>
        );
}

export default TableEngine;

/*tableStructure: this defines , the headers , how each column is styled
 * expected structure : array of objects
 *      such that each object has :
 *                           {header:"<displayed header name>",
 *                           accessor:"<accessor name(not displayed)>" ,
 *                           className:"<mostly will contain tailwind styling utils >",
 *                           render:"(OPTIONAL)if exist will have a rendering function"}
 *
 * this engine ensures reusability
 * */
