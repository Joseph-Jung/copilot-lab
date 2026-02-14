import { render, screen } from '@testing-library/react';
import HomePage from './HomePage';

vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));
vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

describe('HomePage', () => {
  it('renders welcome message', () => {
    render(<HomePage />);
    expect(screen.getByText(/Welcome to the The Daily Harvest!/)).toBeInTheDocument();
    expect(screen.getByText(/Check out our products page/)).toBeInTheDocument();
  });

  it('renders header and footer', () => {
    render(<HomePage />);
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });
});
