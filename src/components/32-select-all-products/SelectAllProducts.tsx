import { useEffect, useRef, useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}
interface SelectAllProductsProps {
  products: Product[];
}

const SelectAllProducts = ({ products }: SelectAllProductsProps) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const selectAllRef = useRef<HTMLInputElement>(null);

  const visibleIds = products.map((product) => product.id);
  const allSelected =
    products.length > 0 && visibleIds.every((id) => selectedIds.has(id));

  const someSelected =
    visibleIds.some((id) => selectedIds.has(id)) && !allSelected;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleProducts = (id: string) => {
    setSelectedIds((prev) => {
      const newSelectedIds = new Set(prev);

      if (newSelectedIds.has(id)) {
        newSelectedIds.delete(id);
      } else {
        newSelectedIds.add(id);
      }

      return newSelectedIds;
    });
  };

  const toggleAllVisible = () => {
    setSelectedIds((prev) => {
      const newSelectedIds = new Set(prev);
      if (allSelected) {
        visibleIds.forEach((id) => newSelectedIds.delete(id));
      } else {
        visibleIds.forEach((id) => newSelectedIds.add(id));
      }
      return newSelectedIds;
    });
  };

  const selectedProducts = products.filter((product) =>
    selectedIds.has(product.id)
  );
  const selectedCount = selectedProducts.length;

  return (
    <div>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <>
          <div>
            <input
              ref={selectAllRef}
              type='checkbox'
              id='select-all'
              checked={allSelected}
              onChange={toggleAllVisible}
            />
            <label htmlFor='select-all'>Select All</label>
          </div>

          <ul>
            {products.map((product) => {
              const isSelected = selectedIds.has(product.id);
              return (
                <li key={product.id}>
                  <input
                    type='checkbox'
                    checked={isSelected}
                    id={product.id}
                    onChange={() => toggleProducts(product.id)}
                  />
                  <label htmlFor={product.id}>
                    <span>{product.name}</span> <span>{product.price}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </>
      )}
      <p data-testid='selected-count'>{selectedCount}</p>
      <ul data-testid='selected-products'>
        {selectedProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default SelectAllProducts;
