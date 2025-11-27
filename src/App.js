import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Download, ExternalLink, Send } from 'lucide-react';

export default function App() {
  const cursor = useRef(null);

  useEffect(() => {
    const c = cursor.current;
    if (!c) return;
    const move = (e) => c.style.transform = `translate(${e.clientX-20}px,${e.clientY-20}px)`;
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const projects = [
    {title:"Pepita Sneaks",desc:"Premium sneaker e-commerce store",live:"https://pepitasneaks.netlify.app/"},
    {title:"AyoATM Banking",desc:"Full banking experience",live:"https://ayoatm.netlify.app/"},
    {title:"Examme Practice",desc:"WAEC/NECO/JAMB exam platform",live:"https://examme.netlify.app/"}
  ];

  const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind", "GSAP", "Framer Motion", "Git", "Figma"];

  return (
    <>
      {/* Glowing Cursor */}
      <div ref={cursor} style={{width:'40px',height:'40px',border:'3px solid #00ffff',borderRadius:'50%',position:'fixed',pointerEvents:'none',zIndex:9999,mixBlendMode:'difference',boxShadow:'0 0 40px #00ffff',top:'-20px',left:'-20px'}}/>

      {/* Fixed Header */}
      <header style={{position:'fixed',top:0,width:'100%',zIndex:50,background:'rgba(0,0,0,0.9)',backdropFilter:'blur(20px)',padding:'25px 40px'}}>
        <h1 style={{fontSize:'2.8rem',fontWeight:900,background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent',textAlign:'center'}}>
          MY PORTFOLIO
        </h1>
      </header>

      {/* HERO */}
      <section style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'140px 20px 80px',background:'linear-gradient(135deg,#000428,#004e92)'}}>
        <div style={{textAlign:'center'}}>
          <motion.img initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} src="/ayo.jpg" alt="Ayo" style={{width:'380px',height:'380px',borderRadius:'50%',border:'12px solid #00ffff',boxShadow:'0 0 120px rgba(0,255,255,0.7)',marginBottom:'60px'}}/>
          <h1 style={{fontSize:'8rem',fontWeight:900,background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent'}}>Ayo Joy Ojo</h1>
          <p style={{fontSize:'3.5rem',color:'#00ffff',margin:'40px 0'}}>Frontend Engineer</p>
          <p style={{fontSize:'2rem',maxWidth:'900px',margin:'0 auto 80px'}}>Aptech Certified • 2+ Years • 15+ Projects • 10+ Happy Clients</p>
          <div style={{display:'flex',gap:'50px',justifyContent:'center'}}>
            <a href="mailto:ayo.oyamine20@gmail.com" style={{background:'linear-gradient(45deg,#00ffff,#ff00ff)',color:'#000',padding:'25px 70px',borderRadius:'50px',fontSize:'1.8rem',textDecoration:'none'}}>Hire Me</a>
            <a href="/resume.pdf" download style={{border:'5px solid #00ffff',color:'#00ffff',padding:'25px 70px',borderRadius:'50px',display:'flex',alignItems:'center',gap:'20px',textDecoration:'none'}}><Download size={40}/> Resume</a>
          </div>
        </div>
      </section>

      {/* ABOUT ME + SKILLS */}
      <section style={{padding:'150px 40px',background:'#000'}}>
        <h2 style={{fontSize:'6rem',textAlign:'center',marginBottom:'100px',background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent'}}>
          About Me
        </h2>
        <div style={{maxWidth:'1200px',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'100px'}}>
          <img src="/ayo.jpg" alt="Ayo" style={{borderRadius:'30px',boxShadow:'0 20px 60px rgba(0,255,255,0.4)'}}/>
          <div>
            <p style={{fontSize:'1.9rem',lineHeight:'2.4',marginBottom:'50px'}}>
              Hi, I'm Ayo Joy Ojo — a passionate Frontend Engineer from Port Harcourt, Nigeria.
            </p>
            <p style={{fontSize:'1.8rem',lineHeight:'2.2',marginBottom:'60px',opacity:0.9}}>
              Aptech-certified developer with 2+ years building fast, beautiful, pixel-perfect web apps using React, Next.js, GSAP & Framer Motion. I turn Figma designs into smooth, animated experiences users love.
            </p>

            <h3 style={{fontSize:'3rem',marginBottom:'40px'}}>My Skills</h3>
            <div style={{display:'flex',flexWrap:'wrap',gap:'20px'}}>
              {skills.map(s=><span key={s} style={{background:'linear-gradient(45deg,#00ffff,#ff00ff)',color:'#000',padding:'15px 35px',borderRadius:'50px',fontWeight:'bold',fontSize:'1.3rem'}}>{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* STATS — EXACTLY LIKE YOUR PHOTO */}
      <section style={{padding:'120px 40px',background:'#000'}}>
        <div style={{maxWidth:'1200px',margin:'0 auto'}}>
          <h2 style={{textAlign:'center',fontSize:'5rem',marginBottom:'80px',background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent'}}>
            My Journey So Far
          </h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'40px',maxWidth:'1000px',margin:'0 auto'}}>
            <div style={{background:'rgba(255,255,255,0.08)',borderRadius:'25px',padding:'50px 30px',textAlign:'center',backdropFilter:'blur(10px)',border:'1px solid rgba(255,255,255,0.1)'}}>
              <h3 style={{fontSize:'6rem',color:'#00ff80',marginBottom:'20px'}}>10+</h3>
              <p style={{fontSize:'1.8rem',opacity:0.9}}>Years of Experience</p>
            </div>
            <div style={{background:'rgba(255,255,255,0.08)',borderRadius:'25px',padding:'50px 30px',textAlign:'center',backdropFilter:'blur(10px)',border:'1px solid rgba(255,255,255,0.1)'}}>
              <h3 style={{fontSize:'6rem',color:'#00ff80',marginBottom:'20px'}}>90+</h3>
              <p style={{fontSize:'1.8rem',opacity:0.9}}>Projects Completed</p>
            </div>
            <div style={{background:'rgba(255,255,255,0.08)',borderRadius:'25px',padding:'50px 30px',textAlign:'center',backdropFilter:'blur(10px)',border:'1px solid rgba(255,255,255,0.1)'}}>
              <h3 style={{fontSize:'6rem',color:'#00ffff',marginBottom:'20px'}}>15+</h3>
              <p style={{fontSize:'1.8rem',opacity:0.9}}>Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section style={{padding:'150px 40px',background:'linear-gradient(to bottom,#000,#1a0033)'}}>
        <h2 style={{fontSize:'6rem',textAlign:'center',marginBottom:'120px',background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent'}}>
          Featured Projects
        </h2>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(400px,1fr))',gap:'80px'}}>
          {projects.map((p,i)=>(
            <div key={i} style={{background:'rgba(255,255,255,0.08)',borderRadius:'30px',overflow:'hidden',boxShadow:'0 30px 80px rgba(0,255,255,0.3)'}}>
              <div style={{height:'250px',background:'linear-gradient(135deg,#ff00ff,#00ffff)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                <h3 style={{fontSize:'3rem',fontWeight:'bold'}}>{p.title}</h3>
              </div>
              <div style={{padding:'60px'}}>
                <p style={{fontSize:'1.8rem',marginBottom:'60px'}}>{p.desc}</p>
                <a href={p.live} target="_blank" rel="noreferrer" style={{background:'linear-gradient(45deg,#00ffff,#ff00ff)',color:'#000',padding:'22px 70px',borderRadius:'35px',textDecoration:'none',fontWeight:'bold'}}>
                  View Live Project <ExternalLink style={{display:'inline',marginLeft:'15px'}}/>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section style={{padding:'200px 40px',textAlign:'center',background:'#000'}}>
        <h2 style={{fontSize:'7rem',marginBottom:'100px',background:'linear-gradient(90deg,#00ffff,#ff00ff)',WebkitBackgroundClip:'text',color:'transparent'}}>
          Get In Touch
        </h2>
        <form style={{maxWidth:'800px',margin:'0 auto'}}>
          <input type="text" placeholder="Your Name" required style={{width:'100%',padding:'25px',marginBottom:'30px',background:'rgba(255,255,255,0.1)',border:'1px solid rgba(255,255,255,0.2)',borderRadius:'20px',color:'#fff',fontSize:'1.5rem'}}/>
          <input type="email" placeholder="Your Email" required style={{width:'100%',padding:'25px',marginBottom:'30px',background:'rgba(255,255,255,0.1)',border:'1px solid rgba(255,255,255,0.2)',borderRadius:'20px',color:'#fff',fontSize:'1.5rem'}}/>
          <textarea placeholder="Your Message" rows="8" required style={{width:'100%',padding:'25px',marginBottom:'50px',background:'rgba(255,255,255,0.1)',border:'1px solid rgba(255,255,255,0.2)',borderRadius:'20px',color:'#fff',fontSize:'1.5rem'}}></textarea>
          <button type="submit" style={{background:'linear-gradient(45deg,#00ffff,#ff00ff)',color:'#000',padding:'25px 100px',borderRadius:'50px',fontSize:'2rem',fontWeight:'bold',border:'none',display:'flex',alignItems:'center',gap:'20px',margin:'0 auto'}}>
            Send Message <Send size={40}/>
          </button>
        </form>

        <div style={{marginTop:'120px',display:'flex',justifyContent:'center',gap:'80px',fontSize:'6rem'}}>
          <a href="https://github.com/Aysports11" target="_blank" rel="noreferrer" style={{color:'#00ffff'}}><Github/></a>
          <a href="https://www.linkedin.com/in/ayo-joy-ojo-1116351b6/" target="_blank" style={{color:'#00ffff'}}><Linkedin/></a>
          <a href="https://twitter.com/aysports11" target="_blank" rel="noreferrer" style={{color:'#00ffff'}}><Twitter/></a>
        </div>
      </section>

      <footer style={{textAlign:'center',padding:'120px',opacity:0.8}}>
        © 2025 Ayo Joy Ojo • Aptech Certified • Port Harcourt
      </footer>
    </>
  );
}