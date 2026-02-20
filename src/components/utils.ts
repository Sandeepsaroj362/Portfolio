export function downloadResume() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sandeep – Full Stack Developer Resume</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: Georgia, serif; max-width: 820px; margin: 40px auto; padding: 40px 48px; color: #1a1a2e; line-height: 1.6; }
  h1 { font-size: 2.4rem; margin-bottom: 4px; color: #0f172a; letter-spacing: -.02em; }
  .sub { color: #475569; font-size: .94rem; margin-bottom: 6px; }
  .contact-row { display: flex; flex-wrap: wrap; gap: 18px; font-size: .84rem; color: #64748b; margin-bottom: 30px; }
  .contact-row a { color: #0ea5e9; text-decoration: none; }
  h2 { font-size: 1rem; text-transform: uppercase; letter-spacing: .14em; color: #0ea5e9; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 6px; margin: 28px 0 14px; }
  .exp-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; }
  .exp-role { font-weight: bold; font-size: .98rem; }
  .exp-date { font-size: .82rem; color: #94a3b8; }
  .exp-org  { font-size: .86rem; color: #0ea5e9; margin-bottom: 8px; }
  ul { margin: 0 0 18px 20px; }
  li { margin-bottom: 5px; font-size: .9rem; color: #374151; }
  .tag { display: inline-block; background: #f1f5f9; border: 1px solid #e2e8f0; padding: 3px 10px; border-radius: 4px; font-size: .75rem; margin: 3px; color: #475569; }
  .summary { font-size: .93rem; color: #475569; line-height: 1.8; }
  @media print { body { margin: 0; padding: 32px; } }
</style>
</head>
<body>
<h1>Sandeep</h1>
<div class="sub">Full Stack Web Developer · MERN · AI Integration</div>
<div class="contact-row">
  <span>📧 <a href="mailto:sandeep@email.com">sandeep@email.com</a></span>
  <span>🔗 <a href="https://linkedin.com">linkedin.com/in/sandeep</a></span>
  <span>💻 <a href="https://github.com">github.com/sandeep</a></span>
  <span>📍 Delhi, India</span>
  <span>📞 +91 99999 99999</span>
</div>

<h2>Professional Summary</h2>
<p class="summary">Final-year B.Tech student at NSUT Delhi specializing in Full-Stack Web Development. Strong experience building scalable MERN applications, RESTful APIs, and AI-integrated systems. Skilled in backend architecture, authentication, database design, and production deployment.</p>

<h2>Experience</h2>
<div class="exp-row"><span class="exp-role">Backend Developer Intern</span><span class="exp-date">Feb 2025 – Mar 2025</span></div>
<div class="exp-org">Infosys Springboard</div>
<ul>
  <li>Built REST APIs for AI-driven accessibility solution serving production users</li>
  <li>Integrated Pinecone vector database for semantic search functionality</li>
  <li>Followed Agile & SDLC practices across sprint cycles</li>
</ul>

<div class="exp-row"><span class="exp-role">Summer Research Intern</span><span class="exp-date">Jun 2025 – Aug 2025</span></div>
<div class="exp-org">NSUT – Delhi</div>
<ul>
  <li>Developed drone GPS navigation modules and path planning algorithms</li>
  <li>Built real-time IoT sensor data processing pipelines</li>
  <li>Integrated IoT devices with telemetry visualization dashboard</li>
</ul>

<div class="exp-row"><span class="exp-role">Cybersecurity Training</span><span class="exp-date">Jul 2025 – Aug 2025</span></div>
<div class="exp-org">C-DAC</div>
<ul>
  <li>Secure system architecture and threat modeling practices</li>
  <li>Risk assessment and vulnerability management frameworks</li>
  <li>Enterprise security standards and compliance protocols</li>
</ul>

<h2>Projects</h2>
<div class="exp-row"><span class="exp-role">Proshop – MERN E-Commerce Platform</span></div>
<ul>
  <li>Full-stack application with JWT auth, Redux Toolkit, admin dashboard</li>
  <li>Dual payment integration: Stripe + PayPal with webhook handling</li>
  <li>MongoDB aggregation pipelines, server-side pagination, product reviews</li>
</ul>

<div class="exp-row"><span class="exp-role">AI Semantic Search Engine</span></div>
<ul>
  <li>NLP semantic search using sentence transformers (768-dim embeddings)</li>
  <li>Pinecone vector DB for ANN search — sub-200ms query times</li>
  <li>Flask REST API, deployed on Infosys accessibility platform</li>
</ul>

<h2>Technical Skills</h2>
<div>
  <span class="tag">React.js</span><span class="tag">Next.js 14</span><span class="tag">TypeScript</span>
  <span class="tag">Node.js</span><span class="tag">Express.js</span><span class="tag">REST APIs</span>
  <span class="tag">MongoDB</span><span class="tag">MySQL</span><span class="tag">Pinecone</span>
  <span class="tag">Python</span><span class="tag">Flask</span><span class="tag">JWT Auth</span>
  <span class="tag">Git & GitHub</span><span class="tag">Tailwind CSS</span><span class="tag">Postman</span>
  <span class="tag">Agile/Scrum</span><span class="tag">Vercel</span><span class="tag">C++</span>
</div>

<h2>Education</h2>
<div class="exp-row"><span class="exp-role">B.Tech – Computer Science</span><span class="exp-date">2022 – 2026</span></div>
<div class="exp-org">NSUT (Netaji Subhas University of Technology), Delhi</div>

<h2>Leadership</h2>
<ul>
  <li><strong>Event Management Coordinator</strong> – Moksha (NSUT Annual Fest)</li>
  <li><strong>PR Head</strong> – DEV-COM (NSUT Developer Community)</li>
</ul>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Sandeep_Resume.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
