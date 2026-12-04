export type AccountType = "agent" | "staff" | "customer";

/** Non-sensitive user info kept in the session for rendering the UI. */
export type SessionUser = {
  id: string;
  email: string;
  name: string;
  accountType: AccountType;
};
