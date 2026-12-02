import SelectAllWithIndeterminate from '../components/33-select-all-indeterminate/SelectAllWithIndeterminate';

const products = [
  { id: '1', name: 'Keyboard', price: 150000 },
  { id: '2', name: 'Mouse', price: 75000 },
  { id: '3', name: 'Monitor', price: 1250000 },
];

function App() {
  return (
    <>
      <SelectAllWithIndeterminate products={products} />
    </>
  );
}

export default App;
