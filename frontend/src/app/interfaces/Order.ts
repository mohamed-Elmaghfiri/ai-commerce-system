import OrderItem from "./OrderItem";

export default interface Order {
  id: number;
  status: string;
  status_display: string;
  full_name: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  total: string;
  created_at: string;
  items?: OrderItem[] | null;
}