/**
 * The content editor builds its form from the shape of the default content, and
 * reads the form back using the same shape, so only known fields are ever saved.
 */
export type Shape = string | string[] | Shape[] | { [key: string]: Shape };

export function readShape(shape: Shape, form: FormData, path: string): Shape {
  if (typeof shape === "string") return String(form.get(path) ?? "").trim();
  if (Array.isArray(shape)) {
    if (typeof shape[0] === "string") {
      return String(form.get(path) ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
    }
    const count = Math.min(Number(form.get(`${path}.count`) ?? 0), 50);
    return Array.from({ length: count }, (_, i) => readShape(shape[0], form, `${path}.${i}`) as { [key: string]: Shape })
      .filter((item) => Object.values(item).some(Boolean));
  }
  return Object.fromEntries(Object.entries(shape).map(([key, value]) => [key, readShape(value, form, path ? `${path}.${key}` : key)]));
}
