const API_BASE_URL = 'https://nstgiqjulg.execute-api.ap-southeast-1.amazonaws.com/prod';

export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}

export interface Product {
  productId: string;
  productName: string;
  price: number;
  image: string;
  category: string;
}

export interface Order {
  orderId: string;
  userId: string;
  items: CartItem[];
  total: number;
  date: string;
  status: string;
}

export const cartApi = {
  async getCart(userId: string): Promise<Cart> {
    const response = await fetch(`${API_BASE_URL}/cart?userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch cart');
    return response.json();
  },

  async addItem(userId: string, item: Omit<CartItem, 'quantity'> & { quantity: number }): Promise<Cart> {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...item })
    });
    if (!response.ok) throw new Error('Failed to add item');
    return response.json();
  },

  async updateQuantity(userId: string, productId: string, quantity: number): Promise<Cart> {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId, quantity })
    });
    if (!response.ok) throw new Error('Failed to update quantity');
    return response.json();
  },

  async removeItem(userId: string, productId: string): Promise<Cart> {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId })
    });
    if (!response.ok) throw new Error('Failed to remove item');
    return response.json();
  },

  async clearCart(userId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    for (const item of cart.items) {
      await this.removeItem(userId, item.productId);
    }
    return this.getCart(userId);
  }
};
