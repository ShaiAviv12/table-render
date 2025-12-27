export function loadRowsFromStorage(key) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return null;

        const cleaned = parsed.filter(
            (r) => r && typeof r === "object" && typeof r.id === "string"
        );

        return cleaned.length ? cleaned : null;
    } catch {
        return null;
    }
}