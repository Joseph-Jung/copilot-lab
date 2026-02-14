import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminPage from './AdminPage';

vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));
vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

const renderAdminPage = () => {
  return render(
    <MemoryRouter>
      <AdminPage />
    </MemoryRouter>
  );
};

describe('AdminPage', () => {
  it('renders admin portal', () => {
    renderAdminPage();
    expect(screen.getByText('Welcome to the admin portal.')).toBeInTheDocument();
  });

  it('shows error message for invalid input', () => {
    renderAdminPage();
    fireEvent.change(screen.getByLabelText(/Set Sale Percent/), { target: { value: 'abc' } });
    fireEvent.click(screen.getByText('Submit'));
    expect(screen.getByText(/Invalid input/)).toBeInTheDocument();
  });

  it('sets sale percent for valid input', () => {
    renderAdminPage();
    fireEvent.change(screen.getByLabelText(/Set Sale Percent/), { target: { value: '10' } });
    fireEvent.click(screen.getByText('Submit'));
    expect(screen.getByText('All products are 10% off!')).toBeInTheDocument();
  });

  it('ends sale when End Sale button is clicked', () => {
    renderAdminPage();
    fireEvent.change(screen.getByLabelText(/Set Sale Percent/), { target: { value: '10' } });
    fireEvent.click(screen.getByText('Submit'));
    fireEvent.click(screen.getByText('End Sale'));
    expect(screen.getByText('No sale active.')).toBeInTheDocument();
  });
});
