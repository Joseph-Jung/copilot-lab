import { render, screen, fireEvent } from '@testing-library/react';
import CheckoutModal from './CheckoutModal';

describe('CheckoutModal', () => {
  it('renders modal content', () => {
    render(<CheckoutModal onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
    expect(screen.getByText('Do you want to proceed with the checkout?')).toBeInTheDocument();
    expect(screen.getByText('Continue Checkout')).toBeInTheDocument();
    expect(screen.getByText('Return to cart')).toBeInTheDocument();
  });

  it('calls onConfirm when continue button is clicked', () => {
    const onConfirm = vi.fn();
    render(<CheckoutModal onConfirm={onConfirm} onCancel={() => {}} />);
    fireEvent.click(screen.getByText('Continue Checkout'));
    expect(onConfirm).toHaveBeenCalled();
  });

  it('calls onCancel when cancel button is clicked', () => {
    const onCancel = vi.fn();
    render(<CheckoutModal onConfirm={() => {}} onCancel={onCancel} />);
    fireEvent.click(screen.getByText('Return to cart'));
    expect(onCancel).toHaveBeenCalled();
  });
});
