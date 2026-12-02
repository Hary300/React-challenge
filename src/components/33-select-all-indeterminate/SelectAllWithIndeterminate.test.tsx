import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SelectAllWithIndeterminate from './SelectAllWithIndeterminate';

const products = [
  { id: '1', name: 'Keyboard', price: 150000 },
  { id: '2', name: 'Mouse', price: 75000 },
  { id: '3', name: 'Monitor', price: 1250000 },
];

describe('SelectAllWithIndeterminate', () => {
  it('renders all products', () => {
    render(<SelectAllWithIndeterminate products={products} />);

    expect(screen.getByText('Keyboard')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
    expect(screen.getByText('Monitor')).toBeInTheDocument();
  });

  it('renders the Select All checkbox', () => {
    render(<SelectAllWithIndeterminate products={products} />);

    expect(
      screen.getByRole('checkbox', { name: /select all/i })
    ).toBeInTheDocument();
  });

  it('starts with all checkboxes unchecked', () => {
    render(<SelectAllWithIndeterminate products={products} />);

    const checkboxes = screen.getAllByRole('checkbox');

    checkboxes.forEach((checkbox) => {
      expect(checkbox).not.toBeChecked();
    });
  });

  it('keeps Select All unchecked when no products are selected', () => {
    render(<SelectAllWithIndeterminate products={products} />);

    expect(
      screen.getByRole('checkbox', { name: /select all/i })
    ).not.toBeChecked();
  });

  it('sets Select All to indeterminate when one product is selected', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    expect(
      screen.getByRole('checkbox', { name: /select all/i })
    ).toBePartiallyChecked();
  });

  it('sets Select All to indeterminate when some products are selected', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    await user.click(screen.getByRole('checkbox', { name: /mouse/i }));

    expect(
      screen.getByRole('checkbox', { name: /select all/i })
    ).toBePartiallyChecked();
  });

  it('sets Select All to checked when all products are selected individually', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    for (const product of products) {
      await user.click(
        screen.getByRole('checkbox', {
          name: new RegExp(product.name, 'i'),
        })
      );
    }

    expect(screen.getByRole('checkbox', { name: /select all/i })).toBeChecked();
  });

  it('selects all products when Select All is clicked from unchecked state', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /select all/i }));

    products.forEach((product) => {
      expect(
        screen.getByRole('checkbox', {
          name: new RegExp(product.name, 'i'),
        })
      ).toBeChecked();
    });
  });

  it('selects all products when Select All is clicked from indeterminate state', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    await user.click(screen.getByRole('checkbox', { name: /select all/i }));

    products.forEach((product) => {
      expect(
        screen.getByRole('checkbox', {
          name: new RegExp(product.name, 'i'),
        })
      ).toBeChecked();
    });
  });

  it('deselects all products when Select All is clicked from checked state', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    const selectAll = screen.getByRole('checkbox', {
      name: /select all/i,
    });

    await user.click(selectAll);
    await user.click(selectAll);

    products.forEach((product) => {
      expect(
        screen.getByRole('checkbox', {
          name: new RegExp(product.name, 'i'),
        })
      ).not.toBeChecked();
    });
  });

  it('updates the selected product count', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    await user.click(screen.getByRole('checkbox', { name: /mouse/i }));

    expect(screen.getByTestId('selected-count')).toHaveTextContent('2');
  });

  it('displays only the selected product names', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    await user.click(screen.getByRole('checkbox', { name: /keyboard/i }));

    const selectedProducts = screen.getByTestId('selected-products');

    expect(selectedProducts).toHaveTextContent('Keyboard');
    expect(selectedProducts).not.toHaveTextContent('Mouse');
    expect(selectedProducts).not.toHaveTextContent('Monitor');
  });

  it('resets Select All to unchecked when all selected products are deselected', async () => {
    const user = userEvent.setup();

    render(<SelectAllWithIndeterminate products={products} />);

    const selectAll = screen.getByRole('checkbox', {
      name: /select all/i,
    });

    await user.click(selectAll);
    await user.click(selectAll);

    expect(selectAll).not.toBeChecked();
    expect(selectAll).not.toBePartiallyChecked();
  });

  it('displays an empty message when there are no products', () => {
    render(<SelectAllWithIndeterminate products={[]} />);

    expect(screen.getByText('No products available.')).toBeInTheDocument();
  });

  it('does not render Select All when there are no products', () => {
    render(<SelectAllWithIndeterminate products={[]} />);

    expect(
      screen.queryByRole('checkbox', { name: /select all/i })
    ).not.toBeInTheDocument();
  });
});
