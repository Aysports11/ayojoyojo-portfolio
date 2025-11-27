export default function About() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-8">
      <div className="max-w-4xl text-center">
        <h1 className="text-7xl font-black mb-12 text-gradient">About Me</h1>
        <img src="/ayo.jpg" alt="Ayo" className="w-80 h-80 rounded-full mx-auto mb-12 border-8 border-cyan-400"/>
        <p className="text-2xl leading-relaxed mb-8">
          Hi, I'm Ayo Joy Ojo — a passionate Frontend Engineer from Port Harcourt, Nigeria.
        </p>
        <p className="text-xl leading-relaxed opacity-90">
          Aptech-certified developer with 2+ years of experience building modern, responsive, and high-performance web applications using React, Next.js, GSAP, and Framer Motion.
        </p>
      </div>
    </div>
  );
}