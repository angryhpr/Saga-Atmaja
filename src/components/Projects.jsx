import React from 'react';

const projectItems = [
  {
    title: 'Distribusi Beras Premium Nusantara',
    description: 'Proyek distribusi beras premium ke seluruh Indonesia dengan jaminan kualitas terbaik.',
    image: '/gambar9.png',
  },
  {
    title: 'Jaringan Suplai Sayuran Segar',
    description: 'Membangun jaringan suplai langsung dari petani untuk menjamin kesegaran sayuran.',
    image: '/gambar8.png',
  },
  {
    title: 'Cold Chain Buah Tropis',
    description: 'Sistem cold chain untuk menjaga kualitas buah-buahan tropis selama distribusi.',
    image: 'gambar7.png',
  },
];

function Projects() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-900">Proyek Kami</h2>
          <p className="mt-3 text-blue-700 max-w-2xl mx-auto">
            Berbagai inisiatif strategis untuk meningkatkan kualitas dan jangkauan distribusi pangan.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectItems.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold text-blue-900">
                  {project.title}
                </h3>

                <p className="text-sm text-blue-700 leading-relaxed">
                  {project.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Projects;