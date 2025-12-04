'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cartApi, Cart, Product, Order } from '@/lib/api';
import { toast } from 'sonner';
import { Minus, Plus, Trash2, ShoppingCart as CartIcon, Search, X, CreditCard, History, User, Package } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SAMPLE_PRODUCTS: Product[] = [
  { productId: 'prod-001', productName: 'MacBook Pro 16"', price: 2499.99, image: '💻', category: 'Electronics' },
  { productId: 'prod-002', productName: 'Magic Mouse', price: 79.00, image: '🖱️', category: 'Electronics' },
  { productId: 'prod-003', productName: 'Magic Keyboard', price: 149.00, image: '⌨️', category: 'Electronics' },
  { productId: 'prod-004', productName: 'Pro Display XDR', price: 4999.99, image: '🖥️', category: 'Electronics' },
  { productId: 'prod-005', productName: 'AirPods Pro', price: 249.00, image: '🎧', category: 'Audio' },
  { productId: 'prod-006', productName: 'iPhone 15 Pro', price: 999.00, image: '📱', category: 'Electronics' },
  { productId: 'prod-007', productName: 'iPad Pro', price: 1099.00, image: '📱', category: 'Electronics' },
  { productId: 'prod-008', productName: 'Apple Watch', price: 399.00, image: '⌚', category: 'Wearables' },
];

export default function ShoppingCart() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState('user-123');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState('products');

  useEffect(() => {
    loadCart();
    loadOrders();
  }, [userId]);

  const loadCart = async () => {
    try {
      const data = await cartApi.getCart(userId);
      setCart(data);
      localStorage.setItem(`cart-${userId}`, JSON.stringify(data));
    } catch (error) {
      const cached = localStorage.getItem(`cart-${userId}`);
      if (cached) setCart(JSON.parse(cached));
    }
  };

  const loadOrders = () => {
    const stored = localStorage.getItem(`orders-${userId}`);
    if (stored) setOrders(JSON.parse(stored));
  };

  const handleAddItem = async (product: Product, quantity: number = 1) => {
    setLoading(true);
    try {
      const data = await cartApi.addItem(userId, { 
        productId: product.productId,
        productName: product.productName,
        price: product.price,
        quantity 
      });
      setCart(data);
      toast.success(`${product.productName} added to cart`);
    } catch (error) {
      toast.error('Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setLoading(true);
    try {
      const data = await cartApi.updateQuantity(userId, productId, quantity);
      setCart(data);
    } catch (error) {
      toast.error('Failed to update quantity');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId: string) => {
    setLoading(true);
    try {
      const data = await cartApi.removeItem(userId, productId);
      setCart(data);
      toast.success('Item removed');
    } catch (error) {
      toast.error('Failed to remove item');
    } finally {
      setLoading(false);
    }
  };

  const handleClearCart = async () => {
    setLoading(true);
    try {
      const data = await cartApi.clearCart(userId);
      setCart(data);
      toast.success('Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = () => {
    if (!cart || cart.items.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    setCheckoutOpen(true);
  };

  const completeCheckout = async () => {
    if (!cart) return;
    
    const order: Order = {
      orderId: `order-${Date.now()}`,
      userId,
      items: cart.items,
      total: cart.subtotal,
      date: new Date().toISOString(),
      status: 'Completed'
    };

    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem(`orders-${userId}`, JSON.stringify(updatedOrders));
    
    await handleClearCart();
    setCheckoutOpen(false);
    toast.success('Order placed successfully!');
  };

  const categories = ['All', ...Array.from(new Set(SAMPLE_PRODUCTS.map(p => p.category)))];
  
  const filteredProducts = SAMPLE_PRODUCTS.filter(p => {
    const matchesSearch = p.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                E-Commerce Store
              </h1>
              <p className="text-slate-600 mt-1">Shop the latest products</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={userId} onValueChange={setUserId}>
                <SelectTrigger className="w-40">
                  <User className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user-123">User 123</SelectItem>
                  <SelectItem value="user-456">User 456</SelectItem>
                  <SelectItem value="user-789">User 789</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="relative">
                <CartIcon className="h-5 w-5" />
                {cart && cart.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
                    {cart.itemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="cart" className="flex items-center gap-2">
                <CartIcon className="h-4 w-4" />
                Cart {cart && cart.itemCount > 0 && `(${cart.itemCount})`}
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                Orders
              </TabsTrigger>
            </TabsList>

            {/* Products Tab */}
            <TabsContent value="products" className="mt-6">
              <div className="mb-6 flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                      onClick={() => setSearchQuery('')}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <Card key={product.productId} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="text-5xl mb-3 text-center">{product.image}</div>
                      <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                      <h3 className="font-semibold mb-1">{product.productName}</h3>
                      <p className="text-2xl font-bold text-blue-600 mb-3">${product.price.toFixed(2)}</p>
                      <Button onClick={() => handleAddItem(product)} disabled={loading} className="w-full">
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Cart Tab */}
            <TabsContent value="cart" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <CartIcon className="h-5 w-5" />
                      Shopping Cart
                    </CardTitle>
                    {cart && cart.items.length > 0 && (
                      <Button variant="outline" size="sm" onClick={handleClearCart} disabled={loading}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Clear Cart
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {!cart || cart.items.length === 0 ? (
                    <div className="text-center py-12">
                      <CartIcon className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                      <p className="text-slate-500 text-lg">Your cart is empty</p>
                      <Button className="mt-4" onClick={() => setActiveTab('products')}>
                        Start Shopping
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.items.map((item) => (
                        <div key={item.productId} className="flex items-center gap-4 p-4 border rounded-lg bg-white">
                          <div className="text-3xl">
                            {SAMPLE_PRODUCTS.find(p => p.productId === item.productId)?.image}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">{item.productName}</p>
                            <p className="text-sm text-slate-600">${item.price.toFixed(2)} each</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                              disabled={loading || item.quantity <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val > 0) handleUpdateQuantity(item.productId, val);
                              }}
                              className="w-16 text-center"
                              min="1"
                            />
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                              disabled={loading}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="icon"
                              onClick={() => handleRemoveItem(item.productId)}
                              disabled={loading}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="text-right min-w-24">
                            <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                      <div className="pt-4 border-t bg-slate-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-lg">Subtotal:</span>
                          <span className="text-2xl font-bold text-blue-600">${cart.subtotal.toFixed(2)}</span>
                        </div>
                        <Button onClick={handleCheckout} className="w-full" size="lg">
                          <CreditCard className="h-5 w-5 mr-2" />
                          Proceed to Checkout
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Order History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <History className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                      <p className="text-slate-500 text-lg">No orders yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Card key={order.orderId}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="font-semibold">{order.orderId}</p>
                                <p className="text-sm text-slate-600">
                                  {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                                </p>
                              </div>
                              <Badge>{order.status}</Badge>
                            </div>
                            <div className="space-y-2 mb-3">
                              {order.items.map((item) => (
                                <div key={item.productId} className="flex justify-between text-sm">
                                  <span>{item.productName} x{item.quantity}</span>
                                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            <div className="pt-3 border-t flex justify-between font-bold">
                              <span>Total:</span>
                              <span className="text-blue-600">${order.total.toFixed(2)}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-3">Order Summary</h3>
              {cart?.items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm mb-2">
                  <span>{item.productName} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="pt-3 border-t mt-3 flex justify-between font-bold">
                <span>Total:</span>
                <span className="text-blue-600">${cart?.subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCheckoutOpen(false)}>Cancel</Button>
            <Button onClick={completeCheckout}>
              <CreditCard className="h-4 w-4 mr-2" />
              Place Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
