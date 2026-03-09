export function normalizeFilter(
  value?: string | string[]
): string[] {
  if (!value) return [];

  const list = Array.isArray(value)
    ? value
    : value.split(",");

  return list.map(v =>
    v
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
  );
}
