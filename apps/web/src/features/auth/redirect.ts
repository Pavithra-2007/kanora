export function safeNextPath(value: string | null) {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return '/';
  try {
    const parsed = new URL(value, 'https://kanora.invalid');
    if (parsed.origin !== 'https://kanora.invalid' || parsed.username || parsed.password) return '/';
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
}

export function getPostAuthDestination(value: string | null) {
  const safePath = safeNextPath(value);
  return safePath === '/' ? '/home' : safePath;
}
