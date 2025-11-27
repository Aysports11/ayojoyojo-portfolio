export default function Projects() {
  const projects = [
    {title:"Pepita Sneaks",live:"https://pepitasneaks.netlify.app/"},
    {title:"AyoATM Banking",live:"https://ayoatm.netlify.app/"},
    {title:"Examme Practice",live:"https://examme.netlify.app/"}
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-purple-900 py-32 px-8">
      <h1 className="text-7xl font-black text-center mb-20 text-gradient">Projects</h1>
      <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {projects.map(p=>(
          <div key={p.title} className="bg-white/10 backdrop-blur rounded-3xl p-10 text-center hover:scale-105 transition">
            <h3 className="text-4xl font-bold mb-6">{p.title}</h3>
            <a href={p.live} target="_blank" className="bg-gradient-to-r from-cyan-400 to-purple-600 text-black px-12 py-5 rounded-full text-xl font-bold inline-block">
              View Live
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}