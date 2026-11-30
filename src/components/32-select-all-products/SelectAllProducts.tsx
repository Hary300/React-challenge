import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}
interface SelectAllProductsProps {
  products: Product[];
}

const SelectAllProducts = ({ products }: SelectAllProductsProps) => {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [isAllSelected, setAllSelected] = useState(false);

  const handleAllSelected = () => {
    setAllSelected((prev) => !prev);
    if (isAllSelected) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(products);
    }
  };

  const handleChange = (id: string) => {
    const isAlreadyAdded = selectedProducts.some(
      (product) => product.id === id
    );

    if (isAlreadyAdded) {
      const remainingProducts = selectedProducts.filter(
        (product) => product.id !== id
      );
      setSelectedProducts(remainingProducts);
      return;
    }

    const userSelectedProduct = products.find((product) => product.id === id);
    if (userSelectedProduct) {
      setSelectedProducts((prev) => [...prev, userSelectedProduct]);
    }
  };
  return (
    <div>
      <div>
        <input type='checkbox' id='select-all' />
        <label htmlFor='select-all'>Select All</label>
      </div>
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
                  Name: <span>{product.name}</span>
                </p>
                <p>
                  Price: <span>{product.price}</span>
                </p>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SelectAllProducts;
