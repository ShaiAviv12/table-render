import React from "react";

function TableRow({
    row,
    columns,
    tdStyle,
    editing,
    draft,
    setDraft,
    setEditing,
    onCellChange,
    renderEditableCell
}) {
    return (
        <tr>
            {columns.map((col) => (
                <td key={col.id} style={tdStyle}>
                    {renderEditableCell({
                        row,
                        col,
                        value: row[col.id],
                        editing,
                        draft,
                        setDraft,
                        setEditing,
                        onCellChange
                    })}
                </td>
            ))}
        </tr>
    );
}

export default React.memo(TableRow, (prev, next) => {
    return prev.row === next.row &&
        prev.columns === next.columns &&
        prev.editing === next.editing &&
        prev.draft === next.draft;
});