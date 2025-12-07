import React from 'react';
import { View } from 'react-native';
import { ShoppingCart, Trash2 } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { Button } from '@/components/ui/Button';

interface CartActionsProps {
  onViewCart?: () => void;
  onClearCart?: () => void;
  onCheckout?: () => void;
  showClearButton?: boolean;
  showCheckoutButton?: boolean;
  className?: string;
}

export const CartActions: React.FC<CartActionsProps> = ({
  onViewCart,
  onClearCart,
  onCheckout,
  showClearButton = true,
  showCheckoutButton = true,
  className = '',
}) => {
  const { items, totalItems, total, clearCart } = useCart();

  const handleClearCart = () => {
    if (onClearCart) {
      onClearCart();
    } else {
      clearCart();
    }
  };

  const hasItems = items.length > 0;

  return (
    <View className={`flex-row space-x-3 ${className}`}>
      {/* View Cart Button */}
      {onViewCart && (
        <Button
          title={`Cart (${totalItems})`}
          leftIcon={<ShoppingCart size={18} color="#ffffff" />}
          onPress={onViewCart}
          variant="secondary"
          className="flex-1"
        />
      )}

      {/* Clear Cart Button */}
      {showClearButton && hasItems && (
        <Button
          title="Clear"
          leftIcon={<Trash2 size={18} color="#ef4444" />}
          onPress={handleClearCart}
          variant="outline"
          titleClassName="text-danger"
          className="border-danger"
        />
      )}

      {/* Checkout Button */}
      {showCheckoutButton && hasItems && onCheckout && (
        <Button
          title={`Checkout $${total.toFixed(2)}`}
          onPress={onCheckout}
          className="flex-1"
        />
      )}
    </View>
  );
};