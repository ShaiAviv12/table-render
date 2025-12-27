import React, { useMemo, useState } from "react";
import TableRow from "./TableRow";

const DataTable = ({
    tableData,
    onCellChange,
    groupByColumnId,
    groupedRows,
    expandedGroups,
    onToggleGroup }) => {
    const { columns, data } = tableData;
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState("");
    const orderedColumns = useMemo(() => {
        return [...columns].sort((a, b) => a.ordinalNo - b.ordinalNo);
    }, [columns]);

    function renderEditableCell({
        row,
        col,
        value,
        editing,
        draft,
        setDraft,
        setEditing,
        onCellChange
    }) {
        const isEditing = editing?.rowId === row.id && editing?.columnId === col.id;

        if (!isEditing) {
            return (
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                        setEditing({ rowId: row.id, columnId: col.id });
                        setDraft(toDraftString(value, col));
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            setEditing({ rowId: row.id, columnId: col.id });
                            setDraft(toDraftString(value, col));
                        }
                    }}
                    style={{ cursor: "pointer" }}
                    title="Click to edit"
                >
                    {formatCellValue(value, col)}
                </div>
            );
        }

        const commit = () => {
            const parsed = parseDraft(draft, col);
            onCellChange(row.id, col.id, parsed);
            setEditing(null);
        };

        const cancel = () => {
            setEditing(null);
        };

        switch (col.type) {
            case "boolean":
                return (
                    <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) => {
                            onCellChange(row.id, col.id, e.target.checked);
                            setEditing(null);
                        }}
                        autoFocus
                    />
                );

            case "select":
                return (
                    <select
                        value={value ?? ""}
                        onChange={(e) => {
                            onCellChange(row.id, col.id, e.target.value);
                            setEditing(null);
                        }}
                        autoFocus
                    >
                        <option value="" disabled>
                            Select...
                        </option>
                        {(col.options ?? []).map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                );

            case "number":
            case "string":
            default:
                return (
                    <input
                        type={col.type === "number" ? "number" : "text"}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") commit();
                            if (e.key === "Escape") cancel();
                        }}
                        onBlur={commit}
                        autoFocus
                        style={{ width: "100%" }}
                    />
                );
        }
    }

    function toDraftString(value, col) {
        if (value === null || value === undefined) return "";
        return String(value);
    }

    function parseDraft(draft, col) {
        if (col.type === "number") {
            if (draft.trim() === "") return null;
            const n = Number(draft);
            return Number.isNaN(n) ? null : n;
        }
        return draft;
    }

    function formatCellValue(value, col) {
        if (value === null || value === undefined) return "";

        switch (col.type) {
            case "boolean":
                return value ? "✓" : "✗";

            case "select": {
                const opt = (col.options ?? []).find((o) => o.value === value);
                return opt ? opt.label : String(value);
            }

            default:
                return String(value);
        }
    }

    const tdStyle = useMemo(
        () => ({
            padding: "10px 12px",
            borderBottom: "1px solid #eee",
            whiteSpace: "nowrap"
        }),
        []
    );
    return (
        <div className="datatable">
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        {orderedColumns.map((col) => (
                            <th
                                key={col.id}
                                style={{
                                    textAlign: "left",
                                    padding: "10px 12px",
                                    borderBottom: "1px solid #ddd",
                                    width: col.width ? `${col.width}px` : "auto",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                {col.title}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {!groupByColumnId ? (
                        data.map((row) => (
                            <TableRow
                                key={row.id}
                                row={row}
                                columns={orderedColumns}
                                tdStyle={tdStyle}
                                editing={editing}
                                draft={draft}
                                setDraft={setDraft}
                                setEditing={setEditing}
                                onCellChange={onCellChange}
                                renderEditableCell={renderEditableCell}
                            />
                        ))
                    ) : (
                        groupedRows.map((group) => {
                            const isExpanded = expandedGroups.has(group.key);
                            const count = group.rows.length;

                            return (
                                <React.Fragment key={group.key}>
                                    <tr>
                                        <td
                                            colSpan={orderedColumns.length}
                                            style={{
                                                padding: "10px 12px",
                                                borderBottom: "1px solid #eee",
                                                whiteSpace: "nowrap",
                                                fontWeight: 600,
                                                cursor: "pointer",
                                                background: "#fafafa"
                                            }}
                                            onClick={() => onToggleGroup(group.key)}
                                            title="Click to expand/collapse"
                                        >
                                            {isExpanded ? "▾" : "▸"} {group.key} ({count} rows)
                                        </td>
                                    </tr>

                                    {isExpanded &&
                                        group.rows.map((row) => (
                                            <TableRow
                                                key={row.id}
                                                row={row}
                                                columns={orderedColumns}
                                                tdStyle={tdStyle}
                                                editing={editing}
                                                draft={draft}
                                                setDraft={setDraft}
                                                setEditing={setEditing}
                                                onCellChange={onCellChange}
                                                renderEditableCell={renderEditableCell}
                                            />
                                        ))}
                                </React.Fragment>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;