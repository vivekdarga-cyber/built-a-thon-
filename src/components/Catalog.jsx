import ClothingItem from './ClothingItem';

// Mock data with image placeholders
const mockItems = [
  { id: 1, name: 'T-Shirt', price: 25, image: '/assets/t-shirt.png' },
  { id: 2, name: 'Jeans', price: 80, image: '/assets/jeans.png' },
  { id: 3, name: 'Hat', price: 15, image: '/assets/hat.png' },
];

const Catalog = ({ onWearItem }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Clothing Catalog</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mockItems.map(item => (
          <ClothingItem key={item.id} item={item} onWearItem={onWearItem} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
