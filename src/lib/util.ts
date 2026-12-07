export const tel = (p: string) => 'tel:+1' + p.replace(/\D/g, '').replace(/^1/, '');
export const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const cleanUrl = (u: string) => u.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
export const isExternal = (h: string) => /^https?:/.test(h);
