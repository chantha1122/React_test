import React from 'react'

export function Body() {
  return (
    <main className="px-6 py-10 font-sans text-center">
      {/* Welcome Section */}
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Welcome to My Website
      </h1>
      <p className="text-gray-600 mb-8">
        This is a simple homepage body with a clean UI.
      </p>

      {/* Simple Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Feature One</h2>
          <p className="text-gray-500">Easy to use components.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Feature Two</h2>
          <p className="text-gray-500">Responsive design with Tailwind.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Feature Three</h2>
          <p className="text-gray-500">Clean and modern layout.</p>
        </div>
      </div>
    </main>
  );
}

