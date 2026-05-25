import type { sign } from "crypto";

const DEFAULT_AUTH_STATE: AuthState = {
  isSignedIn: boolean,
  userName: string | null,
  userId: string | null,
};

const DEFAULT_AUTH_STATE: AuthState = {
  isSignedIn: boolean,
  userName: string | null,
  userId: string | null,
  refreshAuth: () => Promise<void>,
  signIn: () => Promise<void>,
  signOut: () => Promise<void>,
};
