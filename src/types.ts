export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface UserInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface ClientInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  user: UserInfo;
  client: ClientInfo;
  products: Product[];
  taxRate: number;
  currency: string;
  logo: string;
}
