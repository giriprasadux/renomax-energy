/** Fill {name} placeholders. Shared by server templates and the client scripts. */
export const fmt = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
