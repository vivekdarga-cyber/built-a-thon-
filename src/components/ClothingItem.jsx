const ClothingItem = ({ item, onWearItem }) => {
  return (
    <div
      className="border rounded-lg p-2 shadow-sm hover:shadow-xl cursor-pointer transition-shadow duration-200"
      onClick={() => onWearItem(item)}
    >
      <div className="w-full h-48 bg-gray-200 mb-2 rounded flex items-center justify-center overflow-hidden">
        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
      </div>
      <h3 className="font-semibold text-gray-800">{item.name}</h3>
      <p className="text-gray-600">${item.price}</p>
    </div>
  );
};

export default ClothingItem;
