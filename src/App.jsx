import React from 'react';
<<<<<<< HEAD
import { cvData } from './data/cvData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  // Ensure we have default objects if cvData fails
  const data = cvData || {};
  const { personalInfo = {}, education = [], workExperience = [], skills = { soft: [], hard: { frontEnd: [], backEnd: [], gameDev: [] } } } = data;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-400 selection:bg-cyan-500/30 selection:text-cyan-400">
      {/* Background Ambient Light - Removed blue/cyan circles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      </div>

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-24">
        <Hero personalInfo={personalInfo} />
        
        <Experience experience={workExperience} />
        
        <Skills skills={skills} />
        
        <Education education={education} />
        
        {/* Simple Contact CTA */}
        <section id="contact" className="section-padding text-center">
          <div className="glass p-12 rounded-[3rem] border-cyan-500/20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to collaborate?</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <a 
              href={personalInfo.whatsapp || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-slate-950 px-10 py-4 rounded-full font-bold hover:bg-cyan-400 hover:text-white transition-all transform hover:scale-105 shadow-xl"
            >
              Contact Me
            </a>
          </div>
        </section>

        <Footer name={personalInfo.name || 'Anggara'} />
      </main>
=======
import Home from './components/Home';
import Leadership from './components/Leadership';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import logoIcon from './assets/Image/gambar1.png';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-blue-600 shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 overflow-hidden rounded-lg bg-white shadow-lg">
                <img src={logoIcon} alt="Logo SAGA" className="h-full w-full object-cover" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-white">SAGA</h1>
                <p className="text-sm text-blue-100">PT. Sagara Arsa Atmaja</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-white hover:opacity-80">Beranda</a>
              <a href="#leadership" className="text-white hover:opacity-80">Tentang</a>
              <a href="#services" className="text-white hover:opacity-80">Proyek</a>
              <a href="#contact" className="text-white hover:opacity-80">Kontak</a>
            </div>

          </div>
        </div>
      </nav>

      {/* Header */}
     <header className="bg-blue-600 pt-24 pb-6">
  <div className="max-w-7xl mx-auto px-4 text-center">
    <h1 className="text-3xl font-bold text-white">
      PT. Sagara Arsa Atmaja
    </h1>
    <p className="text-blue-100 mt-2">
      Nama yang menggambarkan filosofi mendalam tentang keluasan wawasan, kedalaman jiwa, dan kekuatan tak terbatas
    </p>
  </div>
</header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 space-y-20 py-12">
        <section id="home">
          <Home />
        </section>

        <section id="leadership">
          <Leadership />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
<footer className="bg-blue-700 text-blue-100 pt-14 pb-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="grid gap-12 lg:grid-cols-3">
      
      {/* Logo */}
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 overflow-hidden rounded-lg bg-white shadow-lg">
                <img src={logoIcon} alt="Logo SAGA" className="h-full w-full object-cover" />
              </div>
          <div>
            <h2 className="text-xl font-semibold text-white">SAGA</h2>
            <p className="text-sm text-blue-200">PT. Sagara Arsa Atmaja</p>
          </div>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-blue-200">
          Perusahaan perdagangan besar yang berkomitmen menyediakan produk pangan berkualitas tinggi untuk memenuhi kebutuhan masyarakat Indonesia dengan nilai-nilai luhur dan tradisi yang kuat.
        </p>
      </div>

      {/* Layanan */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Layanan</h3>
        <ul className="space-y-3 text-sm text-blue-100">
          <li>Perdagangan Besar Beras</li>
          <li>Perdagangan Besar Sayuran</li>
          <li>Perdagangan Besar Buah-buahan</li>
          <li>Hasil Perikanan & Peternakan</li>
        </ul>
      </div>

      {/* Karir */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Karir</h3>
        <ul className="space-y-3 text-sm text-blue-100">
          <li><a href="#" className="hover:text-white transition">Lowongan Kerja</a></li>
          <li><a href="#" className="hover:text-white transition">Magang</a></li>
          <li><a href="#" className="hover:text-white transition">Program Trainee</a></li>
          <li><a href="#" className="hover:text-white transition">Budaya Perusahaan</a></li>
        </ul>
      </div>

    </div>

    {/* Bottom */}
    <div className="mt-12 border-t border-blue-600 pt-6 text-center text-sm text-blue-200">
      Designed with © 2025 PT. Sagara Arsa Atmaja (SAGA). All rights reserved.
    </div>

  </div>
</footer>

>>>>>>> f7e6dd80e258e8a98395660e2a91f25b00a4ab9a
    </div>
  );
}

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> f7e6dd80e258e8a98395660e2a91f25b00a4ab9a
