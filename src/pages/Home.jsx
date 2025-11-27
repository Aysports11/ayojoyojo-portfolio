import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-purple-900 text-white px-8">
      <div className="text-center">
        <img src="/ayo.jpg" alt="Ayo" className="w-96 h-96 rounded-full mx-auto mb-12 border-8 border-cyan-400 shadow-2xl" />
        <h1 className="text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
          Ayo Joy Ojo
        </h1>
        <p className="text-4xl mb-8">Frontend Engineer</p>
        <p className="text-2xl mb-12 max-w-3xl mx-auto">
          Aptech-certified React developer • 2+ years • 15+ projects • 10+ happy clients
        </p>
        <div className="flex gap-10 justify-center">
          <Link to="/contact" className="bg-gradient-to-r from-cyan-400 to-purple-600 text-black px-16 py-6 rounded-full text-2xl font-bold hover:scale-110 transition">
            Hire Me
          </Link>
          <a href="/resume.pdf" download className="border-4 border-cyan-400 text-cyan-400 px-16 py-6 rounded-full text-2xl font-bold flex items-center gap-4 hover:bg-cyan-400 hover:text-black transition">
            <Download/> Resume
          </a>
        </div>
      </div>
    </div>
  );
}