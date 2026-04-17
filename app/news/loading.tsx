export default function Loading() {
  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-(--spc-green)">
        Loading News...
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main skeleton */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-64 bg-gray-200 animate-pulse rounded-xl"></div>

          <div className="grid md:grid-cols-2 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-40 bg-gray-200 animate-pulse rounded-xl"></div>
            ))}
          </div>
        </div>

        {/* Sidebar skeleton */}
        <div className="space-y-4">
          <div className="h-40 bg-gray-200 animate-pulse rounded-xl"></div>
          <div className="h-40 bg-gray-200 animate-pulse rounded-xl"></div>
        </div>

      </div>
    </div>
  )
}