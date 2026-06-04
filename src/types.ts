export interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  interests: string[];
  imageUrl: string;
  online: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}
