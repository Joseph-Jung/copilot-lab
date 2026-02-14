import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProductsPage from './ProductsPage';
import { CartContext } from '../context/CartContext';

vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));
vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));
vi.mock('./ReviewModal', () => ({
  default: () => <div data-testid="review-modal">ReviewModal</div>
}));

// Mock fetch
global.fetch = vi.fn();

const mockAddToCart = vi.fn();
const mockCartContext = {
  cartItems: [],
  addToCart: mockAddToCart,
  clearCart: vi.fn()
};

const mockProducts = [
  {
    id: '1',
    name: 'Apple',
    price: 1.99,
    reviews: [],
    inStock: true
  },
  {
    id: '2',
    name: 'Orange',
    price: 2.99,
    reviews: [],
    inStock: false
  }
];

const renderWithCartContext = () => {
  return render(
    <CartContext.Provider value={mockCartContext}>
      <ProductsPage />
    </CartContext.Provider>
  );
};

describe('ProductsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    // Mock fetch to not resolve immediately
    (global.fetch as any).mockImplementation(() => new Promise(() => {}));

    renderWithCartContext();
    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });

  it('renders products after loading', async () => {
    // Mock successful fetch responses for all products
    (global.fetch as any).mockImplementation((url: string) => {
      if (url.includes('apple.json')) {
        return Promise.resolve({
          ok: true,
          json: async () => mockProducts[0]
        });
      }
      if (url.includes('orange.json')) {
        return Promise.resolve({
          ok: true,
          json: async () => mockProducts[1]
        });
      }
      // For grapes and pear, return generic products
      return Promise.resolve({
        ok: true,
        json: async () => ({ id: '3', name: 'Product', price: 1.99, reviews: [], inStock: true })
      });
    });

    renderWithCartContext();

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });

    expect(screen.getByText('Orange')).toBeInTheDocument();
  });

  it('shows Add to Cart button for in-stock products', async () => {
    (global.fetch as any).mockImplementation((url: string) => {
      if (url.includes('apple.json')) {
        return Promise.resolve({
          ok: true,
          json: async () => mockProducts[0]
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ id: '3', name: 'Product', price: 1.99, reviews: [], inStock: true })
      });
    });

    renderWithCartContext();

    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });

    // Should have "Add to Cart" buttons for in-stock items
    const addToCartButtons = screen.getAllByText('Add to Cart');
    expect(addToCartButtons.length).toBeGreaterThan(0);
  });

  it('shows Out of Stock for out-of-stock products', async () => {
    (global.fetch as any).mockImplementation((url: string) => {
      if (url.includes('orange.json')) {
        return Promise.resolve({
          ok: true,
          json: async () => mockProducts[1]
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ id: '3', name: 'Product', price: 1.99, reviews: [], inStock: true })
      });
    });

    renderWithCartContext();

    await waitFor(() => {
      expect(screen.getByText('Orange')).toBeInTheDocument();
    });

    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('throws error if CartContext is missing', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ProductsPage />)).toThrow('CartContext must be used within a CartProvider');
    spy.mockRestore();
  });
});
