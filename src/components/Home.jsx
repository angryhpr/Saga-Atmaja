import React from 'react';
import HeroSlider from "../components/Heroslider";

function Home() {
  return (
    <>
      {/* HeroSlider */}
      <div className="px-6 mt-6 ">
       <div className="w-full h-[260px] md:h-[320px] rounded-2xl overflow-hidden shadow-lg">
         <HeroSlider />
        </div>
      </div>

      {/* Section text + image */}
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div>
            <h1 className="text-5xl font-bold text-blue-900 mb-4">
              SAGA
            </h1>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Nama kami bukanlah sekadar identitas, melainkan sebuah janji. Diambil dari bahasa Sanskerta, Sagara Arsa Atmaja menggambarkan komitmen kami untuk menjadi
            </p>

            <p className="text-gray-500">
              "Pewaris nilai-nilai luhur seluas samudra, yang membawa harapan dan kebahagiaan bagi sesamanya."
            </p>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src="/gambar2.png"
              alt="Sayuran"
              className="w-full max-w-md object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;