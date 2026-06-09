import Order from "./Order";

export default interface DashboardStats {
  total_orders: number;
  delivered_orders: number;
  pending_orders: number;
  cancelled_orders: number;
  total_users: number;
  total_products: number;
  recent_orders: Order[];
}