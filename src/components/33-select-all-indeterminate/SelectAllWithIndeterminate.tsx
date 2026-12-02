import { useEffect, useRef, useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface SelectAllWithIndeterminateProps {
  products: Product[];
}
const SelectAllWithIndeterminate = ({
  products,
}: SelectAllWithIndeterminateProps) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const selectRef = useRef<HTMLInputElement>(null);

  const visibleIds = products.map((product) => product.id);
  const allSelected =
    products.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const someSelected =
    visibleIds.some((id) => selectedIds.has(id)) && !allSelected;

  useEffect(() => {
    if (selectRef.current) {
      selectRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleSelect = (id: string) => {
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

  const toggleAllSelect = () => {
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
  const productsCount = selectedProducts.length;
  return (
    <div>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <>
          <div>
            <input
              ref={selectRef}
              type='checkbox'
              id='select-all'
              checked={allSelected}
              onChange={toggleAllSelect}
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
                    id={product.id}
                    checked={isSelected}
                    onChange={() => toggleSelect(product.id)}
                  />
                  <label htmlFor={product.id}>
                    <span>{product.name}</span>
                    <span>{product.price}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <p data-testid='selected-count'>{productsCount}</p>
          <ul data-testid='selected-products'>
            {selectedProducts.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default SelectAllWithIndeterminate;
