export default function ExplorePage() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Explore</h2>
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="aspect-[9/16] bg-gray-300 rounded-md flex items-center justify-center">
            <p className="text-sm">Video {index + 1}</p>
          </div>
        ))}
      </div>
    </div>
  );
}