const Avatar = ({ wornItems }) => {
  return (
    <div className="relative w-full h-[500px] border-2 border-dashed rounded-lg">
      <img
        src="/assets/mannequin.png"
        alt="Mannequin"
        className="absolute inset-0 w-full h-full object-contain"
      />

      {/* Render worn items */}
      {wornItems.map((item) => (
        <div key={item.id} className="absolute inset-0 flex items-center justify-center">
          <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
        </div>
      ))}
    </div>
  );
};

export default Avatar;
