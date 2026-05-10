export default function LivePage() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">LIVE</h2>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="rounded-md overflow-hidden">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <p>LIVE Stream {index + 1}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}