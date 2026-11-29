import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface ProductSelectionListProps {
  products: Product[];
}

const ProductSelectionList = ({ products }: ProductSelectionListProps) => {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  const handleChange = (id: string) => {
    const isAlreadyAdded = selectedProducts.some(
      (product) => product.id === id
    );
    if (isAlreadyAdded) {
      setSelectedProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );
      return;
    }

    const selectedProductByUser = products.filter(
      (product) => product.id === id
    );

    setSelectedProducts((prev) => [...prev, ...selectedProductByUser]);
  };
  return (
    <div>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <input
                type='checkbox'
                id={product.id}
                onChange={() => handleChange(product.id)}
              />
              <label htmlFor={product.id}>
                <p>
                  Product Name: <span>{product.name}</span>
                </p>
                <p>
                  Price: <span>{product.price}</span>
                </p>
              </label>
            </li>
          ))}
        </ul>
      )}
      <p data-testid='selected-count'>{selectedProducts.length}</p>

      {products.length !== 0 &&
        (selectedProducts.length === 0 ? (
          <p>No products selected.</p>
        ) : (
          <ul data-testid='selected-products'>
            {selectedProducts.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        ))}
    </div>
  );
};

export default ProductSelectionList;
