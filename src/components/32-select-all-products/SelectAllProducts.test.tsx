import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SelectAllProducts from './SelectAllProducts';

const products = [
  { id: '1', name: 'Keyboard', price: 150000 },
  { id: '2', name: 'Mouse', price: 75000 },
  { id: '3', name: 'Monitor', price: 1250000 },
];

describe('SelectAllProducts', () => {
  it('renders all products', () => {
    render(<SelectAllProducts products={products} />);

    expect(screen.getByText('Keyboard')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
    expect(screen.getByText('Monitor')).toBeInTheDocument();
  });

  it('renders the Select All checkbox', () => {
    render(<SelectAllProducts products={products} />);

    expect(
      screen.getByRole('checkbox', { name: /select all/i })
    ).toBeInTheDocument();
  });

  it('renders a checkbox for each product', () => {
    render(<SelectAllProducts products={products} />);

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

  it('starts with all checkboxes unchecked', () => {
    render(<SelectAllProducts products={products} />);

    const checkboxes = screen.getAllByRole('checkbox');

    checkboxes.forEach((checkbox) => {
      expect(checkbox).not.toBeChecked();
    });
  });

  it('selects all products when Select All is checked', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /select all/i }));

    products.forEach((product) => {
      expect(
        screen.getByRole('checkbox', { name: new RegExp(product.name, 'i') })
      ).toBeChecked();
    });
  });

  it('deselects all products when Select All is unchecked', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    const selectAll = screen.getByRole('checkbox', {
      name: /select all/i,
    });

    await user.click(selectAll);
    await user.click(selectAll);

    products.forEach((product) => {
      expect(
        screen.getByRole('checkbox', { name: new RegExp(product.name, 'i') })
      ).not.toBeChecked();
    });
  });

  it('allows selecting an individual product', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(screen.getByRole('checkbox', { name: /keyboard/i })).toBeChecked();
  });

  it('updates the selected count when a product is selected', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(screen.getByTestId('selected-count')).toHaveTextContent('1');
  });

  it('automatically checks Select All when every product is selected individually', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    for (const product of products) {
      await user.click(
        screen.getByRole('checkbox', {
          name: new RegExp(product.name, 'i'),
        })
      );
    }

    expect(screen.getByRole('checkbox', { name: /select all/i })).toBeChecked();
  });

  it('automatically unchecks Select All when one product is deselected', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    const selectAll = screen.getByRole('checkbox', {
      name: /select all/i,
    });

    await user.click(selectAll);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(selectAll).not.toBeChecked();
  });

  it('displays the names of selected products', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    await user.click(screen.getByRole('checkbox', { name: /monitor/i }));

    const selectedList = screen.getByTestId('selected-products');

    expect(selectedList).toHaveTextContent('Keyboard');
    expect(selectedList).toHaveTextContent('Monitor');
    expect(selectedList).not.toHaveTextContent('Mouse');
  });

  it('displays zero as the selected count initially', () => {
    render(<SelectAllProducts products={products} />);

    expect(screen.getByTestId('selected-count')).toHaveTextContent('0');
  });

  it('sets Select All to indeterminate when only some products are selected', async () => {
    const user = userEvent.setup();

    render(<SelectAllProducts products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    const selectAll = screen.getByRole('checkbox', {
      name: /select all/i,
    }) as HTMLInputElement;

    expect(selectAll).not.toBeChecked();
    expect(selectAll.indeterminate).toBe(true);

    await user.click(screen.getByRole('checkbox', { name: /mouse/i }));
    await user.click(screen.getByRole('checkbox', { name: /monitor/i }));

    expect(selectAll.indeterminate).toBe(false);

    await user.click(selectAll);

    expect(selectAll.indeterminate).toBe(false);
  });

  it('displays an empty message when there are no products', () => {
    render(<SelectAllProducts products={[]} />);

    expect(screen.getByText('No products available.')).toBeInTheDocument();
  });

  it('does not display the Select All checkbox when there are no products', () => {
    render(<SelectAllProducts products={[]} />);

    expect(
      screen.queryByRole('checkbox', { name: /select all/i })
    ).not.toBeInTheDocument();
  });
});
