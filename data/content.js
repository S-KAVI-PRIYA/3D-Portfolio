export const html = {
  "skills": `
    <div class="head"><p class="eyebrow">Skills</p><h2>Tools I use <span class="grad">every day</span></h2><p class="sub">I'm open to web development jobs, internships and freelance projects.</p></div>
    <div class="grid3">
      <div class="card"><h3>Programming</h3><div class="tags"><span>Python</span><span>Java</span><span>C (Basics)</span><span>SQL</span></div></div>
      <div class="card"><h3>Web &amp; Design</h3><div class="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Flask</span><span>Figma</span></div></div>
      <div class="card"><h3>Soft Skills</h3><div class="tags"><span>Communication</span><span>Creativity</span><span>Problem-Solving</span><span>Teamwork</span></div></div>
    </div>
  `,
  "experience": `
    <div class="head"><p class="eyebrow">My journey</p><h2>Work <span>Experience</span></h2></div>
    <div class="exp">
      <div class="exp-tabs" id="expTabs">
        <button class="on" data-t="0">Kodbud<small>JUN 2026</small></button>
        <button data-t="1">Alfido Tech<small>DEC 2025</small></button>
      </div>
      <div>
        <div class="exp-panel on"><h3>Web Development Intern <span>@ Kodbud</span></h3><span class="date">June 2026</span>
          <ul><li>Built responsive, user-friendly web pages with HTML, CSS and JavaScript.</li><li>Converted design mockups into functional front-end interfaces.</li><li>Improved consistency through responsive design and cross-browser compatibility.</li><li>Debugged issues and collaborated with the development team.</li></ul></div>
        <div class="exp-panel"><h3>UI/UX Design Intern <span>@ Alfido Tech</span></h3><span class="date">December 2025</span>
          <ul><li>Designed intuitive, visually appealing web app interfaces in Figma.</li><li>Created wireframes and interactive prototypes.</li><li>Applied UI/UX best practices to improve usability and design quality.</li><li>Collaborated on real-time projects.</li></ul></div>
      </div>
    </div>
  `,
  "projects": `
    <div class="head"><p class="eyebrow">Projects</p><h2>Things I have <span class="grad">built</span></h2></div>
    <div class="grid2">
      <article class="card project">
        <div class="ptag">Python · Flask</div><h3>AI Study Planner</h3>
        <p>A smart study plan generator on a Flask backend. Students enter subjects and goals, and the app builds a structured, personalised schedule through a clean web interface.</p>
        <div class="tags"><span>Python</span><span>Flask</span><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
        <a class="btn primary sm" href="https://github.com/S-KAVI-PRIYA/project" target="_blank" rel="noopener">View on GitHub</a>
      </article>
      <article class="card project">
        <div class="ptag">AI · RAG · Python</div><h3>Agri Guide</h3>
        <p>An agriculture assistant with two paths. <b>Dataset:</b> the question is embedded with MiniLM, matched to crop records in ChromaDB, and Gemini answers only from that context. <b>Web:</b> out-of-dataset questions go to Gemini with Google Search grounding, with a DuckDuckGo fallback.</p>
        <div class="tags"><span>Python</span><span>Gemini</span><span>ChromaDB</span><span>MiniLM</span><span>Semantic Search</span></div>
        <a class="btn primary sm" href="https://github.com/S-KAVI-PRIYA/AgriGuide" target="_blank" rel="noopener">View on GitHub</a>
      </article>
      <article class="card project" style="grid-column:1 / -1;">
        <div class="ptag">Full-Stack · Flask · SQLite</div><h3>AI Personal Expense Tracker</h3>
        <p>A full-stack web app to record expenses and track spending against a monthly budget.</p>
        <ul class="plist">
          <li>Built REST APIs in Flask with SQLite storage for adding, viewing and deleting expenses and updating the budget.</li>
          <li>Added a category chart (Chart.js) to show where the money goes.</li>
          <li>Added rule-based spending insights covering budget usage, top category and daily average.</li>
        </ul>
        <div class="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Python (Flask)</span><span>SQLite</span><span>Chart.js</span></div>
        <a class="btn primary sm" href="https://github.com/S-KAVI-PRIYA/AI-expense-tracker" target="_blank" rel="noopener">View on GitHub</a>
      </article>
    </div>
    <p class="center"><a class="link" href="https://github.com/S-KAVI-PRIYA?tab=repositories" target="_blank" rel="noopener">View all repositories ↗</a></p>
  `,
  "certifications": `
    <div class="head"><p class="eyebrow">Certifications</p><h2>My <span class="grad">Certificates</span></h2><p class="sub">Tap a card to view the certificate.</p></div>
    <div class="filters" id="filters"></div>
    <div class="grid3" id="certGrid"></div>
  `,
  "education": `
    <div class="head"><p class="eyebrow">Education</p><h2>Education</h2><h3>I’m an IT student focused on web development and UI/UX design, and I’m looking for opportunities to <span class="grad">grow and build real-world projects.</span></h3></div>
    <div class="bento">
      <div class="card big"><span class="pill">2024 to 2028</span><h3>B.Tech, Information Technology</h3><h4>St. Joseph's Institute of Technology</h4><div class="cgpa"><b>8.03</b><span>CGPA</span></div></div>
      <div class="card"><span class="pill">HSC</span><h3>Higher Secondary Education</h3><h4>SS Govt Girls Higher Secondary School</h4>
        <div class="two"><div><b>51%</b><span>10th grade</span></div><div><b>66.16%</b><span>12th grade</span></div></div></div>
    </div>
  `,
  "contact": `
    <div class="head"><p class="eyebrow">Contact</p><h2>Let us build something <span class="grad">together</span></h2><p class="sub">Hiring for an internship or have a project in mind? Send a note and I will reply.</p></div>
    <div class="contact-grid">
      <div class="info">
        <a class="irow" href="mailto:kavipriya.skip@gmail.com"><i>@</i><div><small>Email</small>kavipriya.skip@gmail.com</div></a>
        <a class="irow" href="tel:+919677184577"><i>☎</i><div><small>Phone</small>+91 96771 84577</div></a>
        <a class="irow" href="https://www.linkedin.com/in/kavipriya-s-7a5493337/" target="_blank" rel="noopener"><i>in</i><div><small>LinkedIn</small>kavipriya-s-7a5493337</div></a>
        <a class="irow" href="https://github.com/S-KAVI-PRIYA" target="_blank" rel="noopener"><i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></i><div><small>GitHub</small>S-KAVI-PRIYA</div></a>
      </div>
      <form id="contactForm">
        <label for="name">Name</label><input id="name" name="name" placeholder="Your name" autocomplete="name" required>
        <label for="email">Email</label><input id="email" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
        <label for="message">Message</label><textarea id="message" name="message" rows="5" placeholder="Tell me about the role or project" required></textarea>
        <button class="btn primary" type="submit" id="sendBtn">Send Message</button><p id="formStatus" aria-live="polite"></p>
      </form>
    </div>
  `,
  "about": `<img class="me" src="kavipriya.jpeg" alt="Kavipriya">
    <div>
      <p class="eyebrow">Hello, I'm</p>
      <h1>Kavipriya <span class="grad">S</span></h1>
      <p>Web Developer · UI/UX Designer · Problem-solving</p>
      <p class="lead">B.Tech Information Technology student | UI/UX Design &amp; Web Development. I build responsive, user-friendly web experiences and AI-powered apps with HTML, CSS, JavaScript, Python and Java.</p>
      <div class="btn-row"><a href="#projects" class="btn primary">View My Work</a><a href="#certifications" class="btn outline">My Certificates</a></div>
      <div class="social">
        <a href="mailto:kavipriya.skip@gmail.com">Email</a>
        <a href="https://github.com/S-KAVI-PRIYA" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/kavipriya-s-7a5493337/" target="_blank" rel="noopener">LinkedIn</a>
        <a href="tel:+919677184577">Call</a>
      </div>
    </div>
  `
};

export const certs = [
  { t: "Generative AI Foundations", by: "AWS Academy", d: "Sep 2025", cat: "AI", chips: ["12 hours", "Digital badge"], f: "https://media.licdn.com/dms/document/media/v2/D4D1FAQFTAJ2GJkaPOw/feedshare-document-url-metadata-scrapper-pdf/B4DZklMPg5HYA0-/0/1757265591651?e=1792836000&v=beta&t=Ux5KerfOxGIaUCuach_yvM3YGJVAly0MrM-MqqLag5U", v: "https://www.credly.com/badges/5fa1ecb8-5e34-41e6-8c54-c64d7b9e9cab" },
  { t: "Java: 50 Very-Easy Challenges", by: "SkillRack", d: "16 Oct 2026", cat: "Programming", chips: ["Completion"], f: "https://www.skillrack.com/faces/free/certificate.xhtml?t=cert&id=642752&key=ZQS"},
  { t: "SQL: Basics (Standard)", by: "SkillRack", d: "17 Aug 2026", cat: "Programming", chips: ["Completion"], f: "https://www.skillrack.com/faces/free/certificate.xhtml?t=cert&id=636162&key=HJQ" },
  { t: "Bronze Medals: 400", by: "SkillRack", d: "05 Aug 2025", cat: "Programming", chips: ["Completion"], f: "https://www.skillrack.com/faces/free/certificate.xhtml?t=cert&id=583794&key=SQU" },

  { t: "OCI 2025 AI Foundations Associate", by: "Oracle University", d: "Mar 2026", cat: "AI", chips: ["Valid till Mar 2028"], f: "certs/oracle-ai.pdf" },
  { t: "Python for Data Science", by: "NPTEL, IIT Madras", d: "Jan to Feb 2025", cat: "Programming", score: "61%", elite: 1, chips: ["4-week course", "Assignments 22.5/25", "Exam 38.52/75"], f: "certs/nptel-python.pdf" },
  { t: "Data Base Management System", by: "NPTEL, IIT Kharagpur", d: "Jan to Mar 2026", cat: "Programming", score: "60%", elite: 1, chips: ["8-week course", "Assignments 22.08/25", "Exam 37.5/75"], f: "certs/nptel-dbms.pdf" },
  { t: "Design Thinking: A Primer", by: "NPTEL, IIT Madras", d: "Jul to Aug 2025", cat: "Design", score: "49%", chips: ["4-week course", "Assignments 18.75/25", "Exam 30/75"], f: "certs/nptel-design.pdf" }
];
