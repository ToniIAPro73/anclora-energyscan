/** A company link alone grants nothing: leads and credits need an administrator's approval. */
export const APPROVED_PROVIDER_STATUSES = ['VERIFIED', 'PREFERRED', 'EXCLUSIVE'];

export function isApprovedProvider(status?: string | null): boolean {
  return Boolean(status && APPROVED_PROVIDER_STATUSES.includes(status));
}
