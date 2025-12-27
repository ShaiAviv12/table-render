import './App.css';
import React, { useEffect, useMemo, useState } from "react";
import { mockTableData } from "./data/mockData";
import DataTable from "./components/DataTable";
import { loadRowsFromStorage } from "./helpers/localStorageHelper"
import Filters from './components/Filters';
const STORAGE_KEY = "cemento.table.rows.v1";


function App() {
  const columns = useMemo(() => mockTableData.columns, []);

  const [rows, setRows] = useState(() => {
    const saved = loadRowsFromStorage(STORAGE_KEY);
    return saved ?? mockTableData.data;
  });

  const [visibleColumnIds, setVisibleColumnIds] = useState(() => {
    return new Set(columns.map((c) => c.id));
  });

  const [search, setSearch] = useState("");

  const [groupByColumnId, setGroupByColumnId] = useState("");
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }, [rows]);

  const visibleColumns = useMemo(() => {
    return columns.filter((c) => visibleColumnIds.has(c.id));
  }, [columns, visibleColumnIds]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;

    return rows.filter((row) =>
      columns.some((col) => String(row[col.id] ?? "").toLowerCase().includes(q))
    );
  }, [rows, search, columns]);

  const groupedRows = useMemo(() => {
    if (!groupByColumnId) return null;

    const groups = new Map();

    for (const row of filteredRows) {
      const rawKey = row[groupByColumnId];
      const key = rawKey === null || rawKey === undefined || rawKey === ""
        ? "(empty)"
        : String(rawKey);

      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }

    return Array.from(groups.entries()).map(([key, rows]) => ({
      key,
      rows
    }));
  }, [filteredRows, groupByColumnId]);

  function toggleColumn(columnId) {
    setVisibleColumnIds((prev) => {
      const next = new Set(prev);
      if (next.has(columnId)) next.delete(columnId);
      else next.add(columnId);
      return next;
    });
  }

  function updateCell(rowId, columnId, newValue) {
    setRows((prev) =>
      prev.map((r) => (r.id === rowId ? { ...r, [columnId]: newValue } : r))
    );
  }

  function toggleGroup(groupKey) {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupKey)) next.delete(groupKey);
      else next.add(groupKey);
      return next;
    });
  }

  return (
    <div className="App">
      <div style={{ padding: 16 }}>
        <h1 style={{ margin: 0, marginBottom: 12 }}>Client Assignment Table</h1>

        <Filters
          columns={columns}
          visibleColumnIds={visibleColumnIds}
          toggleColumn={toggleColumn}
          search={search}
          setSearch={setSearch}
          groupByColumnId={groupByColumnId}
          setGroupByColumnId={setGroupByColumnId}
          setExpandedGroups={setExpandedGroups}

        />
        <DataTable
          tableData={{ columns: visibleColumns, data: filteredRows }}
          onCellChange={updateCell}
          groupByColumnId={groupByColumnId}
          groupedRows={groupedRows}
          expandedGroups={expandedGroups}
          onToggleGroup={toggleGroup}
        />
      </div>
    </div>
  );
}

export default App;
