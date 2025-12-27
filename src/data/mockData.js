export const mockTableData = {
    columns: [
        { id: "name", ordinalNo: 1, title: "Name", type: "string", width: 220 },
        { id: "age", ordinalNo: 2, title: "Age", type: "number", width: 90 },
        { id: "isActive", ordinalNo: 3, title: "Active", type: "boolean", width: 110 },
        {
            id: "status",
            ordinalNo: 4,
            title: "Status",
            type: "select",
            width: 140,
            options: [
                { value: "new", label: "New" },
                { value: "active", label: "Active" },
                { value: "blocked", label: "Blocked" }
            ]
        },
        { id: "country", ordinalNo: 5, title: "Country", type: "string", width: 160 }
    ],

    data: [
        { id: "1", name: "Alice", age: 30, isActive: true, status: "active", country: "Israel" },
        { id: "2", name: "Bob", age: 24, isActive: false, status: "new", country: "USA" },
        { id: "3", name: "Charlie", age: 41, isActive: true, status: "blocked", country: "USA" },
        { id: "4", name: "Dana", age: 36, isActive: true, status: "active", country: "Israel" },
        { id: "5", name: "Eli", age: 29, isActive: false, status: "new", country: "UK" }
    ]
};