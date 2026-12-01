import SelectAllProducts from '../components/32-select-all-products/SelectAllProducts';

const products = [
  { id: '1', name: 'Keyboard', price: 150000 },
  { id: '2', name: 'Mouse', price: 75000 },
  { id: '3', name: 'Monitor', price: 1250000 },
];

function App() {
  return (
    <>
      <SelectAllProducts products={products} />
    </>
  );
}

export default App;
