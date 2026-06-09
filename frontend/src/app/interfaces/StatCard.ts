export default interface StatCard {
  label: string;
  value: string | number;
  icon: string;
  change?: number; 
  changeLabel?: string;
}