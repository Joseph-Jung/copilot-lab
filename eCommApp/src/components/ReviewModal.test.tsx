import { render, screen, fireEvent } from '@testing-library/react';
import ReviewModal from './ReviewModal';
import { Product, Review } from '../types';

describe('ReviewModal', () => {
  const product: Product = {
    id: '1',
    name: 'Apple',
    price: 1.99,
    reviews: [
      { author: 'Jane', comment: 'Great!', date: '2026-02-13' }
    ],
    inStock: true
  };

  it('renders reviews for product', () => {
    render(<ReviewModal product={product} onClose={() => {}} onSubmit={() => {}} />);
    expect(screen.getByText('Reviews for Apple')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
    expect(screen.getByText('Great!')).toBeInTheDocument();
  });

  it('renders no reviews message if product has no reviews', () => {
    const noReviewProduct = { ...product, reviews: [] };
    render(<ReviewModal product={noReviewProduct} onClose={() => {}} onSubmit={() => {}} />);
    expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
  });

  it('calls onSubmit when review is submitted', () => {
    const onSubmit = vi.fn();
    render(<ReviewModal product={product} onClose={() => {}} onSubmit={onSubmit} />);
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText('Your review'), { target: { value: 'Nice apple!' } });
    fireEvent.click(screen.getByText('Submit'));
    expect(onSubmit).toHaveBeenCalled();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<ReviewModal product={product} onClose={onClose} onSubmit={() => {}} />);
    fireEvent.click(screen.getByText('Close'));
    expect(onClose).toHaveBeenCalled();
  });

  it('returns null if product is null', () => {
    const { container } = render(<ReviewModal product={null} onClose={() => {}} onSubmit={() => {}} />);
    expect(container.firstChild).toBeNull();
  });
});
