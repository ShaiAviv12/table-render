import React from 'react';

const Filters = ({ columns, visibleColumnIds, toggleColumn, search, setSearch, groupByColumnId, setGroupByColumnId, setExpandedGroups }) => {
    return (
        <div className="filters">
            <div
                style={{
                    marginBottom: 12,
                    padding: 12,
                    border: "1px solid #ddd",
                    borderRadius: 8
                }}
            >
                <div style={{ fontWeight: 600, marginBottom: 8 }}>Columns</div>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {columns.map((col) => (
                        <label key={col.id} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                            <input
                                type="checkbox"
                                checked={visibleColumnIds.has(col.id)}
                                onChange={() => toggleColumn(col.id)}
                            />
                            <span>{col.title}</span>
                        </label>
                    ))}
                </div>
                <div style={{ margin: "12px 0" }}>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search across all columns..."
                        style={{
                            width: "100%",
                            maxWidth: 420,
                            padding: "10px 12px",
                            border: "1px solid #ddd",
                            borderRadius: 8
                        }}
                    />
                </div>
                <div style={{ marginBottom: 12, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                    <label style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontWeight: 600 }}>Group by</span>
                        <select
                            value={groupByColumnId}
                            onChange={(e) => {
                                setGroupByColumnId(e.target.value);
                                setExpandedGroups(new Set());
                            }}
                        >
                            <option value="">(no grouping)</option>
                            {columns.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.title}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Filters;