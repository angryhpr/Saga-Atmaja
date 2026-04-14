import React from 'react';

const leaders = [
  {
    name: 'Sony Arief Abdullah',
    title: 'Direktur',
    bio: 'Memimpin visi strategis perusahaan dengan pengalaman luas di bidang perdagangan komoditas pangan.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Mochamad Ryan Januar Akbar',
    title: 'Komisaris',
    bio: 'Mengawasi tata kelola perusahaan dan memastikan implementasi standar kualitas tertinggi.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  },
];

function Leadership() {
  return (
    <div className="mt-10 pt-8 pb-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6">

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-900">
            Management Team
          </h2>
          <p className="mt-3 text-blue-700 max-w-2xl mx-auto">
            Dipimpin oleh visioner berpengalaman dalam industri perdagangan komoditas.
          </p>
        </div>

        {/* Card */}
        <div className="grid gap-5 md:grid-cols-2">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              
              {/* Image */}
              <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-gray-100">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Name */}
              <h3 className="text-lg font-semibold text-blue-900 mb-1">
                {leader.name}
              </h3>

              {/* Title */}
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-50 text-blue-800 rounded-full mb-3">
                {leader.title}
              </span>

              {/* Bio */}
              <p className="text-sm text-blue-700 leading-relaxed">
                {leader.bio}
              </p>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Leadership;