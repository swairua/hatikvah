import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { X, Minus, Plus, ShoppingCart, CreditCard, Smartphone } from 'lucide-react';

interface Beat {
  id: string;
  title: string;
  image: string;
  price: number;
}

interface CartItem extends Beat {
  quantity: number;
  license?: string;
}

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (paymentMethod: 'stripe' | 'mpesa', couponCode?: string) => void;
}

export const Cart = ({ 
  items, 
  isOpen, 
  onClose, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}: CartProps) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'mpesa'>('stripe');

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = appliedCoupon === 'WELCOME10' ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'WELCOME10') {
      setAppliedCoupon('WELCOME10');
      setCouponCode('');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex justify-end">
      <div className="w-full max-w-md bg-card border-l border-border h-full overflow-y-auto scrollbar-custom">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Your Cart</h2>
            {items.length > 0 && (
              <Badge variant="secondary">{items.length}</Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center p-6">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some beats to get started</p>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Cart Items */}
            <div className="flex-1 p-6 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-muted/30 rounded-lg">
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded object-cover"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.title}</h4>
                    {item.license && (
                      <Badge variant="outline" className="text-xs mt-1">
                        {item.license}
                      </Badge>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-semibold text-primary">
                        KES {item.price.toLocaleString()}
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0"
                          onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-8 h-8 p-0"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Coupon Section */}
            <div className="p-6 border-t border-border space-y-4">
              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <Input 
                    placeholder="Coupon code (try WELCOME10)" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="focus-gold"
                  />
                  <Button variant="outline" onClick={applyCoupon}>
                    Apply
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg border border-success/20">
                  <span className="text-sm font-medium text-success">
                    WELCOME10 Applied (-10%)
                  </span>
                  <Button size="sm" variant="ghost" onClick={removeCoupon}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {/* Order Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>KES {subtotal.toLocaleString()}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-success">
                    <span>Discount</span>
                    <span>-KES {discount.toLocaleString()}</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="gold-accent">KES {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <h4 className="font-medium">Payment Method</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={paymentMethod === 'mpesa' ? 'default' : 'outline'}
                    size="sm"
                    className={paymentMethod === 'mpesa' ? 'btn-hero' : ''}
                    onClick={() => setPaymentMethod('mpesa')}
                  >
                    <Smartphone className="w-4 h-4 mr-2" />
                    M-Pesa
                  </Button>
                  
                  <Button
                    variant={paymentMethod === 'stripe' ? 'default' : 'outline'}
                    size="sm"
                    className={paymentMethod === 'stripe' ? 'btn-hero' : ''}
                    onClick={() => setPaymentMethod('stripe')}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Card
                  </Button>
                </div>
              </div>

              {/* Checkout Button */}
              <Button 
                size="lg" 
                className="btn-hero w-full"
                onClick={() => onCheckout(paymentMethod, appliedCoupon || undefined)}
              >
                Checkout - KES {total.toLocaleString()}
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Secure payment • Instant download • Lifetime access
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};