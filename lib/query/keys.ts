/**
 * Central query-key factory. Keep every key here so invalidation stays
 * consistent across the app, e.g.
 *   queryClient.invalidateQueries({ queryKey: queryKeys.wallet.all })
 */
export const queryKeys = {
  wallet: {
    all: ["wallet"] as const,
    balance: () => [...queryKeys.wallet.all, "balance"] as const,
    transactions: (filters: Record<string, unknown> = {}) =>
      [...queryKeys.wallet.all, "transactions", filters] as const,
  },
} as const;
