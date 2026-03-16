import { useRef, useState, useEffect } from "react";

const TypewriterText = () => {
  const [text, setText] = useState("");
  const fullText = "Get to know more about my journey and interests ↓";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative inline-block">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 blur-xl opacity-50 animate-pulse"></div>
      <p className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 text-2xl md:text-4xl font-medium">
        {text}<span className="animate-pulse">|</span>
      </p>
    </div>
  );
};

const TerminalTyping = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const terminalLines = [
      { text: "> Initializing portfolio...", delay: 0 },
      { text: "> Loading projects and experience...", delay: 1000 },
    ];

    terminalLines.forEach((line) => {
      setTimeout(() => {
        setLines((prev) => [...prev, line.text]);
      }, line.delay);
    });
  }, []);

  return (
    <div className="font-mono text-lg md:text-xl space-y-2">
      {lines.map((line, index) => (
        <div key={index} className="text-green-400 animate-pulse">
          {line}
        </div>
      ))}
    </div>
  );
};

const ParticleSphere = () => {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particles = [];
    const particleCount = 100;
    const radius = 150;

    canvas.width = 400;
    canvas.height = 400;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        this.x = radius * Math.sin(phi) * Math.cos(theta);
        this.y = radius * Math.sin(phi) * Math.sin(theta);
        this.z = radius * Math.cos(phi);
        this.originalX = this.x;
        this.originalY = this.y;
        this.originalZ = this.z;
        this.scatterX = (Math.random() - 0.5) * 600;
        this.scatterY = (Math.random() - 0.5) * 600;
        this.scatterZ = (Math.random() - 0.5) * 600;
      }

      scatter() {
        this.x += (this.scatterX - this.x) * 0.1;
        this.y += (this.scatterY - this.y) * 0.1;
        this.z += (this.scatterZ - this.z) * 0.1;
      }

      restore() {
        this.x += (this.originalX - this.x) * 0.1;
        this.y += (this.originalY - this.y) * 0.1;
        this.z += (this.originalZ - this.z) * 0.1;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    particlesRef.current = particles;

    let rotation = 0;

    const animate = () => {
      ctx.fillStyle = "rgba(4, 8, 26, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      rotation += 0.005;

      particles.forEach((particle) => {
        if (isHovered) {
          particle.scatter();
        } else {
          particle.restore();
        }

        const rotatedX = particle.x * Math.cos(rotation) - particle.z * Math.sin(rotation);
        const rotatedZ = particle.x * Math.sin(rotation) + particle.z * Math.cos(rotation);

        const scale = 300 / (300 + rotatedZ);
        const x2d = rotatedX * scale + canvas.width / 2;
        const y2d = particle.y * scale + canvas.height / 2;

        ctx.fillStyle = `rgba(96, 165, 250, ${scale})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, 2 * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered]);

  return (
    <canvas
      ref={canvasRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-2xl cursor-pointer"
    />
  );
};

export default function About() {
  return (
    <>
      <section id="about" className="py-8 md:py-16 text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <div className="space-y-6">
            <div className="bg-[#020617] border border-blue-500/20 rounded-xl p-6 shadow-lg">
              <TerminalTyping />
            </div>
            <TypewriterText />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0 flex items-center justify-center">
              <ParticleSphere />
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                Hello! I'm Mathiarasi E, a motivated and detail-focused professional with a strong interest in Artificial Intelligence.{" "}
                <span className="font-bold text-white">
                  I have basic knowledge in areas like Machine Learning, Natural Language Processing (NLP), and Web Development
                </span>
                , and I'm familiar with programming languages such as Python and Java.
              </p>
              <p className="text-white">
                I have explored tools like POS tagging, text classification, and beginner-level projects using Hugging Face. 
                I enjoy learning new things, solving problems, and working well with others in a team. 
                I'm always eager to improve and use technology to make tasks easier and more effective.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I'm a dedicated learner and problem solver, driven by curiosity and
                    a passion for technology. I strive to create solutions that
                    make a difference through continuous learning and collaboration.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      Mathiarasi E
                    </cite>
                    <div className="flex items-center gap-2">
                      <span className="text-white">Computer Science and Business Systems Student</span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
