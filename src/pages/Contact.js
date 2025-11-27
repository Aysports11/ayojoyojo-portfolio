export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-8">
      <div className="text-center">
        <h1 className="text-7xl font-black mb-12 text-gradient">Get In Touch</h1>
        <p className="text-3xl mb-8">ayo.oyamine20@gmail.com</p>
        <div className="flex justify-center gap-16 text-6xl">
          <a href="https://github.com/Aysports11" target="_blank" className="hover:text-cyan-400"><Github/></a>
          <a href="https://linkedin.com/in/ayo-joy-ojo-1116351b6/" target="_blank" className="hover:text-cyan-400"><Linkedin/></a>
          <a href="https://twitter.com/aysports11" target="_blank" className="hover:text-cyan-400"><Twitter/></a>
        </div>
      </div>
    </div>
  );
}