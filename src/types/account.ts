export type AccountProfile = {
  name: string | null;
  phone: string;
};

export type AccountResponse = {
  error?: string;
  ok?: boolean;
};

export type AuthEndpoint = "request-code" | "confirm-code" | "logout";
