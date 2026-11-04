/** Pure URL helper: safe to import from Server and Client Components. */
export function avatarUrl(seed: string): string {
  return `/avatars/${encodeURIComponent(seed)}`;
}