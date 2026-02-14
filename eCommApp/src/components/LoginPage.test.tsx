import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';

vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));
vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

describe('LoginPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('renders login form', () => {
    render(<LoginPage />);
    expect(screen.getByText('Admin Login')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  });

  it('shows error for invalid credentials', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'wrong' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByText('Login'));
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  it('navigates to admin page for valid credentials', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'admin' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'admin' } });
    fireEvent.click(screen.getByText('Login'));
    expect(mockNavigate).toHaveBeenCalledWith('/admin');
  });
});
