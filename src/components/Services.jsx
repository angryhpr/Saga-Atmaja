import React from 'react';

function Services() {
  const services = [
    {
      title: 'Perdagangan Besar Beras',
      description: 'Menyediakan berbagai jenis beras berkualitas tinggi untuk kebutuhan domestik Indonesia.',
      commodities: ['Beras Cianjur', 'Beras Pandan Wangi', 'Premium', 'Organik'],
      image:
        'gambar3.png',
      label: 'beras',
    },
    {
      title: 'Perdagangan Besar Sayuran',
      description: 'Distribusi sayuran segar dari petani lokal ke seluruh nusantara.',
      commodities: ['Pakcoy', 'Lettuce', 'Brokoli', 'Bayam', 'Kangkung'],
      image:
        'gambar4.png',
      label: 'sayur',
    },
    {
      title: 'Perdagangan Buah-buahan',
      description: 'Buah segar & bergizi tinggi untuk masyarakat Indonesia.',
      commodities: ['Alpukat', 'Jeruk', 'Mangga', 'Nanas', 'Semangka'],
      image:
        'gambar5.png',
      label: 'buah',
    },
    {
      title: 'Hasil Perikanan & Peternakan',
      description: 'Produk perikanan, peternakan & olahan daging berkualitas.',
      commodities: ['Lele', 'Nila', 'Daging Sapi Frozen', 'Daging Ayam Frozen', 'Susu', 'Telur'],
      image:
        'gambar6.png',
      label: 'Daging',
    },
  ];

  return (
    <div className="py-12">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-3xl font-bold text-blue-900">Bidang Usaha Kami</h2>
        <p className="mt-3 text-blue-700">
          Melayani kebutuhan pangan berkualitas tinggi untuk pasar domestik Indonesia dengan komoditas pilihan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            {/* Image */}
            <div
              className="relative h-48 bg-cover bg-center"
              style={{ backgroundImage: `url(${service.image})` }}
            >
              <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-white/80 backdrop-blur text-[10px] font-medium text-blue-700 uppercase tracking-wide">
                {service.label}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-semibold text-blue-900">
                {service.title}
              </h3>

              <p className="text-sm text-blue-700 leading-relaxed">
                {service.description}
              </p>

              <div>
                <p className="text-xs font-semibold text-blue-900 mb-2">
                  Komoditas:
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.commodities.map((item) => (
                    <span
                      key={item}
                      className="text-[10px] font-semibold px-2 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;