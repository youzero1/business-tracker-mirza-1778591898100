export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type Listing = {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  contactEmail: string;
  createdAt: string;
  updatedAt: string;
  sellerName?: string;
};

export type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
};

export type ListingFormData = {
  title: string;
  description: string;
  category: string;
  contactEmail: string;
};

export type AuthFormData = {
  name?: string;
  email: string;
  password: string;
};

export type ApiError = {
  message: string;
};
