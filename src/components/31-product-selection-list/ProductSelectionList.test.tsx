import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductSelectionList from './ProductSelectionList';

const products = [
  { id: '1', name: 'Keyboard', price: 150000 },
  { id: '2', name: 'Mouse', price: 75000 },
  { id: '3', name: 'Monitor', price: 1250000 },
];

describe('ProductSelectionList', () => {
  it('renders all products', () => {
    render(<ProductSelectionList products={products} />);

    expect(screen.getByText('Keyboard')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
    expect(screen.getByText('Monitor')).toBeInTheDocument();
  });

  it('displays the price of each product', () => {
    render(<ProductSelectionList products={products} />);

    expect(screen.getByText('150000')).toBeInTheDocument();
    expect(screen.getByText('75000')).toBeInTheDocument();
    expect(screen.getByText('1250000')).toBeInTheDocument();
  });

  it('renders a checkbox for each product', () => {
    render(<ProductSelectionList products={products} />);

    expect(
      screen.getByRole('checkbox', { name: /keyboard/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: /mouse/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: /monitor/i })
    ).toBeInTheDocument();
  });

  it('starts with all products unselected', () => {
    render(<ProductSelectionList products={products} />);

    const checkboxes = screen.getAllByRole('checkbox');

    checkboxes.forEach((checkbox) => {
      expect(checkbox).not.toBeChecked();
    });
  });

  it('displays zero as the initial selected product count', () => {
    render(<ProductSelectionList products={products} />);

    expect(screen.getByTestId('selected-count')).toHaveTextContent('0');
  });

  it('selects a product when its checkbox is checked', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(screen.getByRole('checkbox', { name: /keyboard/i })).toBeChecked();
  });

  it('deselects a product when its checkbox is unchecked', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    const checkbox = screen.getByRole('checkbox', { name: /keyboard/i });

    await user.click(checkbox);
    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
  });

  it('updates the selected product count when a product is selected', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(screen.getByTestId('selected-count')).toHaveTextContent('1');
  });

  it('updates the selected product count when multiple products are selected', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));
    await user.click(screen.getByRole('checkbox', { name: /mouse/i }));

    expect(screen.getByTestId('selected-count')).toHaveTextContent('2');
  });

  it('displays the names of selected products', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));
    await user.click(screen.getByRole('checkbox', { name: /monitor/i }));

    const selectedList = screen.getByTestId('selected-products');

    expect(within(selectedList).getByText('Keyboard')).toBeInTheDocument();
    expect(within(selectedList).getByText('Monitor')).toBeInTheDocument();
    expect(within(selectedList).queryByText('Mouse')).not.toBeInTheDocument();
  });

  it('removes a product from the selected list when deselected', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    const keyboardCheckbox = screen.getByRole('checkbox', {
      name: /keyboard/i,
    });
    const mouseCheckbox = screen.getByRole('checkbox', { name: /mouse/i });

    await user.click(keyboardCheckbox);
    await user.click(mouseCheckbox);

    const selectedList = screen.getByTestId('selected-products');
    expect(within(selectedList).getByText('Keyboard')).toBeInTheDocument();
    expect(within(selectedList).getByText('Mouse')).toBeInTheDocument();

    await user.click(keyboardCheckbox);

    expect(selectedList).toBeInTheDocument();
    expect(
      within(selectedList).queryByText('Keyboard')
    ).not.toBeInTheDocument();
    expect(within(selectedList).getByText('Mouse')).toBeInTheDocument();
    expect(screen.getByTestId('selected-count')).toHaveTextContent('1');
  });

  it('displays a message when no products are selected', () => {
    render(<ProductSelectionList products={products} />);

    expect(screen.getByText('No products selected.')).toBeInTheDocument();
  });

  it('does not display the no-selection message when products are selected', async () => {
    const user = userEvent.setup();

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(screen.queryByText('No products selected.')).not.toBeInTheDocument();
  });

  it('displays an empty message when there are no products', () => {
    render(<ProductSelectionList products={[]} />);

    expect(screen.getByText('No products available.')).toBeInTheDocument();
  });

  it('does not display the no-selection message when there are no products', () => {
    render(<ProductSelectionList products={[]} />);

    expect(screen.queryByText('No products selected.')).not.toBeInTheDocument();
  });

  it('does not mutate the original products array', async () => {
    const user = userEvent.setup();
    const originalProducts = [...products];

    render(<ProductSelectionList products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(products).toEqual(originalProducts);
  });
});
