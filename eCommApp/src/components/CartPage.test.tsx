import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CartPage from './CartPage';
import { CartContext, CartItem } from '../context/CartContext';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./CheckoutModal', () => ({
    default: ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
        <div data-testid="checkout-modal">
            <button onClick={onConfirm} data-testid="confirm-checkout">Confirm</button>
            <button onClick={onCancel} data-testid="cancel-checkout">Cancel</button>
        </div>
    )
}));

const mockCartItems: CartItem[] = [
    {
        id: '1',
        name: 'Test Product 1',
        price: 29.99,
        quantity: 2,
        image: 'test1.jpg',
        reviews: [],
        inStock: true
    },
    {
        id: '2',
        name: 'Test Product 2',
        price: 49.99,
        quantity: 1,
        image: 'test2.jpg',
        reviews: [],
        inStock: true
    }
];

const mockCartContext = {
    cartItems: mockCartItems,
    addToCart: vi.fn(),
    clearCart: vi.fn()
};

const renderWithCartContext = (cartContext = mockCartContext) => {
    return render(
        <CartContext.Provider value={cartContext}>
            <CartPage />
        </CartContext.Provider>
    );
};

describe('CartPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('displays cart items when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });

    // Verify that an empty cart message is displayed when the cart is empty.
    it('displays empty cart message when cart is empty', () => {
        const emptyCartContext = {
            ...mockCartContext,
            cartItems: []
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    });

    it('opens checkout modal when checkout button is clicked', () => {
        renderWithCartContext();
        const checkoutBtn = screen.getByText('Checkout');
        fireEvent.click(checkoutBtn);
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
    });

    it('processes order and clears cart on confirm checkout', () => {
        renderWithCartContext();
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        expect(mockCartContext.clearCart).toHaveBeenCalled();
        expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
        // Processed items should be shown
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });

    it('closes checkout modal on cancel', () => {
        renderWithCartContext();
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('cancel-checkout'));
        // Modal should be gone
        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
    });

    it('throws error if CartContext is missing', () => {
        // Suppress error output for this test
        const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
        expect(() => render(<CartPage />)).toThrow('CartContext must be used within a CartProvider');
        spy.mockRestore();
    });

    it('handles cart items with zero or negative quantity (edge case)', () => {
        const edgeCartContext = {
            ...mockCartContext,
            cartItems: [
                { ...mockCartItems[0], quantity: 0 },
                { ...mockCartItems[1], quantity: -2 }
            ]
        };
        renderWithCartContext(edgeCartContext);
        // Should still render the items, but quantities are shown as is
        expect(screen.getByText('Quantity: 0')).toBeInTheDocument();
        expect(screen.getByText('Quantity: -2')).toBeInTheDocument();
    });

    it('handles cart item with missing image gracefully', () => {
        const missingImageCartContext = {
            ...mockCartContext,
            cartItems: [{ ...mockCartItems[0], image: undefined }]
        };
        renderWithCartContext(missingImageCartContext);
        // Should render an img with alt text
        expect(screen.getByAltText('Test Product 1')).toBeInTheDocument();
    });

    it('handles cart item with missing name gracefully', () => {
        const missingNameCartContext = {
            ...mockCartContext,
            cartItems: [{ ...mockCartItems[0], name: undefined }]
        };
        renderWithCartContext(missingNameCartContext);
        // Should render without crashing
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
    });

    it('handles cart item with price 0', () => {
        const zeroPriceCartContext = {
            ...mockCartContext,
            cartItems: [{ ...mockCartItems[0], price: 0 }]
        };
        renderWithCartContext(zeroPriceCartContext);
        expect(screen.getByText('Price: $0.00')).toBeInTheDocument();
    });

    it('renders correctly with a large number of cart items (edge case)', () => {
        const manyItems = Array.from({ length: 50 }, (_, i) => ({
            ...mockCartItems[0],
            id: String(i),
            name: `Product ${i}`
        }));
        const manyCartContext = {
            ...mockCartContext,
            cartItems: manyItems
        };
        renderWithCartContext(manyCartContext);
        expect(screen.getByText('Product 0')).toBeInTheDocument();
        expect(screen.getByText('Product 49')).toBeInTheDocument();
    });
});
