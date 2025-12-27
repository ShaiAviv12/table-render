# Client Side Assignment – Schema-Driven React Table

This project implements a **generic, schema-driven data table** in React, based on the requirements provided in the assignment PDF.

The table is fully driven by a column schema and supports editing, persistence, grouping, and performance optimizations for large datasets.

---

## 🚀 Features

### ✅ Schema-Driven Design

- The table receives a `columns` array as a **schema**
- Rows are dynamic objects keyed by `column.id`
- No hard-coded columns or models

### ✅ Supported Column Types

- **String**
- **Number**
- **Boolean**
- **Select** (with schema-defined options)

Each type renders and edits appropriately.

---

### ✅ Inline Editing

- Click a cell to edit
- Type-aware editors (text, number, checkbox, select)
- Commit on blur / Enter
- Changes propagate through a single data owner

---

### ✅ Column Visibility (Show / Hide)

- User can toggle visible columns via checkboxes
- Schema remains unchanged; visibility is UI state only

---

### ✅ Global Search

- One search input filters rows across **all columns**
- Case-insensitive
- Efficiently memoized

---

### ✅ Row Grouping

- Group rows by any selected column
- Collapsible groups
- Group header displays summary (row count)
- Grouping is derived from current filtered rows

---

### ✅ Local Persistence

- Table data is persisted in `localStorage`
- Reloading the page restores the latest state
- Safe fallback to mock data if storage is empty or invalid

---

### ✅ Performance Optimizations

- `useMemo` for derived data (sorting, filtering, grouping)
- Row-level memoization (`React.memo`)
- Immutable updates ensure only edited rows re-render
- Handles datasets of **2,000+ rows × 10+ columns** smoothly

---

## 🧠 Architecture Overview

### Data Flow

mockData → App (state owner) → DataTable → TableRow / Cell
↑
localStorage

### State Ownership

- **App**
  - Owns row data
  - Handles persistence
  - Owns UI state (search, grouping, visibility)
- **DataTable**
  - Rendering + interaction only
- **Cells**
  - UI-only editing state (draft values)

## 📁 Project Structure

src/
├─ components/
│ ├─ DataTable.jsx
│ ├─ TableRow.jsx
│ └─ Filters.jsx
├─ data/
│ └─ mockData.js
├─ App.jsx
└─ index.js

---

## 🧩 Data Shape

### Table Input

```js
{
  columns: Array<{
    id: string,
    ordinalNo: number,
    title: string,
    type: string,
    width?: number,
    options?: { value: string, label: string }[]
  }>,
  data: Array<{
    id: string,
    [columnId: string]: any
  }>
}
```
