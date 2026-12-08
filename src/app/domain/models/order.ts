export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface AppliedDiscount {
  reason: string;
  percent: number;
}

export interface Order {
  id: number;
  customerName: string;
  createdAt: string;
  random: boolean;
  items: OrderItem[];
  subtotal: number;
  discounts: AppliedDiscount[];
  total: number;
}

export interface NewOrderLine {
  productId: number;
  quantity: number;
}
