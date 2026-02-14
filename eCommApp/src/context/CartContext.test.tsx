import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider, CartContext } from './CartContext';
import { useContext } from 'react';
import { Product } from '../types';

describe('CartContext', () => {
  const TestComponent = () => {
    const cart = useContext(CartContext);
    if (!cart) return <div>No context</div>;
    return (
      <>
        <div data-testid="cart-items">{cart.cartItems.length}</div>
        <button onClick={() => cart.addToCart({ id: '1', name: 'Apple', price: 1, reviews: [], inStock: true })}>Add</button>
        <button onClick={cart.clearCart}>Clear</button>
      </>
    );
  };

  it('provides cart context and allows adding/clearing items', () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );
    expect(screen.getByTestId('cart-items').textContent).toBe('0');
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('cart-items').textContent).toBe('1');
    fireEvent.click(screen.getByText('Clear'));
    expect(screen.getByTestId('cart-items').textContent).toBe('0');
  });
});
