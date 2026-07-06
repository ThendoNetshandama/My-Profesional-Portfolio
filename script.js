// ============ SHARED UTILITIES ============

// Set current year
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

// Nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Scroll reveal
const revObs = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
  {threshold: .1}
);
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

// Highlight active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === currentPage || (currentPage === 'index.html' && a.getAttribute('href') === '#home')) {
    a.classList.add('active');
  }
});

// ============ HOME PAGE ============

// Stat counters
document.querySelectorAll('.stat .n').forEach(el => {
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    obs.unobserve(el);
    const target = +el.dataset.count; let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => { cur = Math.min(cur + step, target); el.textContent = cur; if (cur >= target) clearInterval(t); }, 35);
  }, {threshold: .5}).observe(el);
});

// Marquee
const marqueeEl = document.getElementById('marquee');
if (marqueeEl) {
  const techs = ['React 19','Next.js','TypeScript','Python','SQL','Oracle Cloud','Power BI','Node.js','MongoDB','Machine Learning','Express.js','Git'];
  marqueeEl.innerHTML = [...techs, ...techs].map(t => '<span>' + t + '</span>').join('<span style="opacity:.2;font-size:13px">&#9733;</span>');
}

// ============ CERTIFICATIONS ============

const certs = [
  {tag:'Oracle 2025',type:'link',issuer:'Oracle',date:'2025',title:'OCI Certified Data Science Professional',desc:'Building, training, and deploying ML models on Oracle Cloud Infrastructure.',url:'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E243CF5350D242668683CC728BAD82760221781DD9045B6B385670978418BB88'},
  {tag:'Oracle 2025',type:'link',issuer:'Oracle',date:'2025',title:'OCI Certified Generative AI Professional',desc:'Generative AI services, LLM deployment, and prompt engineering on OCI.',url:'https://catalog-education.oracle.com/pls/certview/sharebadge?id=EB4228683F3F0A28AA9E7DBFF9DC69384BA825BE31D4C3D39E39BC7ADE0C128F'},
  {tag:'Oracle 2025',type:'link',issuer:'Oracle',date:'2025',title:'AI Vector Search Certified Professional',desc:'Vector search, embeddings, and semantic retrieval within Oracle Database.',url:'https://catalog-education.oracle.com/pls/certview/sharebadge?id=F31C261F11B4F6F64A7BDB470CA4AA49138E46358AA5E777B8B243D154791E96'},
  {tag:'Oracle',type:'link',issuer:'Oracle',date:'2025',title:'OCI Foundations Associate',desc:'Core OCI services: compute, storage, networking, identity, and security.',url:'https://catalog-education.oracle.com/pls/certview/sharebadge?id=0CE9603194B832E127CD1B0DD538917A03A17B3EBB09D1E6CAF8E4CFDE605319'},
  {tag:'Oracle',type:'link',issuer:'Oracle',date:'2025',title:'Data Platform Foundations Associate',desc:'Oracle data platform, warehousing, and analytics services.',url:'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E243CF5350D242668683CC728BAD827651721AE7AB80E4F1D9320EF43C53EA13'},
  {tag:'IBM SkillsBuild',type:'credly',issuer:'IBM',date:'2024',title:'Artificial Intelligence Fundamentals',desc:'Core AI concepts, use cases, and ethical considerations in AI systems.',badgeId:'221a51be-fab0-43eb-81ae-3630b727e3df'},
  {tag:'IBM SkillsBuild',type:'credly',issuer:'IBM',date:'2024',title:'Data Fundamentals',desc:'Data literacy, data lifecycle, and the basics of data analysis workflows.',badgeId:'1a991af7-904b-4b4a-8c0c-db4b59db10a6'},
  {tag:'IBM SkillsBuild',type:'credly',issuer:'IBM',date:'2024',title:'Project Management Fundamentals',desc:'Project lifecycle, agile basics, and delivery management.',badgeId:'5bffdfb0-16a8-4175-8654-cc52626148de'},
  {tag:'Power Learn Project',type:'link',issuer:'Power Learn Project',date:'2024',title:'Data Science & Machine Learning Track',desc:'EDA, feature engineering, model evaluation, and business insight delivery.',url:'https://academy.powerlearnprojectafrica.org/verify-cert/5658c13b-bd07-444d-9683-cc1f5d0c6873'},
];

function buildCertCard(c) {
  const badge = c.type === 'credly'
    ? '<div class="credly-wrap"><div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="' + c.badgeId + '" data-share-badge-host="https://www.credly.com"></div></div>'
    : '';
  const verifyBtn = c.type === 'link'
    ? '<a class="verify-btn" href="' + c.url + '" target="_blank" rel="noopener">Verify &#8599;</a>'
    : '<a class="verify-btn" href="https://www.credly.com/badges/' + c.badgeId + '" target="_blank" rel="noopener">Verify &#8599;</a>';
  return (
    '<div class="cert-card reveal">' +
    '<div class="cert-tag">' + c.tag + '</div>' +
    badge +
    '<h4>' + c.title + '</h4>' +
    '<p>' + c.desc + '</p>' +
    '<div class="cert-footer">' +
    '<div class="cert-meta-info"><span>' + c.issuer + '</span><br><span>' + c.date + '</span></div>' +
    verifyBtn +
    '</div>' +
    '</div>'
  );
}

const certsGrid = document.getElementById('certsGrid');
if (certsGrid) {
  certsGrid.innerHTML = certs.map(buildCertCard).join('');
  document.querySelectorAll('.cert-card').forEach(el => revObs.observe(el));
}

// ============ PROJECTS ============

const projects = [
  {cat:'Data',title:'COVID-19 Data Analysis Dashboard',desc:'Interactive dashboard analysing case trends, recovery rates, and regional spread from public health datasets.',stack:['Python','Pandas','Power BI']},
  {cat:'Cloud',title:'Cloud Workload Scheduling Analysis',desc:'Analysis of workload scheduling strategies and cost-performance trade-offs across OCI compute resources.',stack:['OCI','Python','SQL']},
  {cat:'Full Stack',title:'Health & Wellness MERN Platform',desc:'Full-stack wellness platform with auth, booking, and content management built on the MERN stack.',stack:['MongoDB','Express','React','Node']},
  {cat:'Full Stack',title:'Care Angels Spa Website',desc:'Responsive booking-ready business website for a spa & wellness client.',stack:['React','Tailwind CSS']},
  {cat:'Full Stack',title:'Vow To Inspire Website',desc:'Brand and content website built for a non-profit inspiration-focused organisation.',stack:['React','JavaScript','CSS']},
  {cat:'Full Stack',title:'Personal Portfolio Website',desc:'This site, performance-tuned and accessible with system-based dark mode and editorial design.',stack:['HTML','CSS','JavaScript']},
  {cat:'Data',title:'SQL Database Projects',desc:'Relational database design and query-optimisation exercises for business reporting use cases.',stack:['SQL','PostgreSQL']},
  {cat:'Data',title:'Machine Learning Projects',desc:'Applied ML models covering classification and regression with full evaluation pipelines.',stack:['Python','scikit-learn']},
  {cat:'Data',title:'Power BI Dashboards',desc:'Business intelligence dashboards translating raw operational data into executive-ready reporting.',stack:['Power BI','Power Query']},
  {cat:'Data',title:'Python Analytics Toolkit',desc:'Reusable Python scripts for data cleaning, EDA, and automated reporting.',stack:['Python','Pandas','Matplotlib']},
  {cat:'Software',title:'Express API Projects',desc:'REST API services with authentication, validation, and MongoDB persistence.',stack:['Node.js','Express','JWT']},
  {cat:'Software',title:'React Component Library',desc:'Reusable, accessible React UI components used across client projects.',stack:['React','TypeScript']},
];

const cats = ['All', ...new Set(projects.map(p => p.cat))];

const filterRow = document.getElementById('filterRow');
if (filterRow) {
  filterRow.innerHTML = cats.map((c,i) =>
    '<button class="filter-btn' + (i===0?' active':'') + '" data-cat="' + c + '">' + c + '</button>'
  ).join('');
}

function renderProjects(filter) {
  const list = filter === 'All' ? projects : projects.filter(p => p.cat === filter);
  const projGrid = document.getElementById('projGrid');
  if (!projGrid) return;
  projGrid.innerHTML = list.map((p,i) =>
    '<div class="proj-tile">' +
    '<div class="proj-ph">' + p.cat + '</div>' +
    '<div>' +
    '<span class="proj-num">' + String(i+1).padStart(2,'0') + ' / ' + String(list.length).padStart(2,'0') + '</span>' +
    '<h4>' + p.title + '</h4>' +
    '<p>' + p.desc + '</p>' +
    '<div class="stack">' + p.stack.map(s => '<span class="pill">' + s + '</span>').join('') + '</div>' +
    '<div class="proj-links"><a href="#">Live Demo</a><a href="#">GitHub</a></div>' +
    '</div></div>'
  ).join('');
}

if (filterRow) {
  renderProjects('All');
  filterRow.addEventListener('click', e => {
    if (!e.target.classList.contains('filter-btn')) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderProjects(e.target.dataset.cat);
  });
}

// ============ SKILLS ============

const skillCats = [
  {cat:'Programming',items:[['Python',90],['JavaScript',85],['TypeScript',78],['SQL',88],['HTML & CSS',90]]},
  {cat:'Frameworks & Data',items:[['React / Node / Express',82],['MongoDB',78],['Power BI / Power Query',85],['Excel',90]]},
  {cat:'Cloud & ML',items:[['Oracle Cloud (OCI)',88],['Machine Learning',80],['Data Engineering',84],['REST APIs & DB Design',83]]},
];

const skillsContent = document.getElementById('skillsContent');
const skillsNav = document.getElementById('skillsNav');
if (skillsContent && skillsNav) {
  skillsContent.innerHTML = skillCats.map((c,i) =>
    '<div class="skill-cat' + (i===0?' active':'') + '" data-cat="' + c.cat + '"><h3>' + c.cat + '</h3>' +
    c.items.map(([n,v]) =>
      '<div class="skill-row"><div class="lbl"><span>' + n + '</span><span>' + v + '%</span></div><div class="bar"><i data-val="' + v + '"></i></div></div>'
    ).join('') + '</div>'
  ).join('');

  skillsNav.innerHTML = skillCats.map((c,i) =>
    '<button class="' + (i===0?'active':'') + '" data-cat="' + c.cat + '">' + c.cat + '</button>'
  ).join('');

  skillsNav.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      skillsNav.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      skillsContent.querySelectorAll('.skill-cat').forEach(c => c.classList.remove('active'));
      skillsContent.querySelector('.skill-cat[data-cat="' + btn.dataset.cat + '"]').classList.add('active');
      skillsContent.querySelectorAll('.skill-cat.active .bar i').forEach(b => b.style.width = b.dataset.val + '%');
    });
  });

  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    skillsContent.querySelectorAll('.skill-cat.active .bar i').forEach(b => b.style.width = b.dataset.val + '%');
    obs.unobserve(entries[0].target);
  }, {threshold: .3}).observe(skillsContent);
}

// ============ EXPERIENCE ============

const experience = [
  {when:'Current',role:'Founder',title:'Zaliyah Consulting Agency',desc:'Delivering cloud engineering, data analytics, and full-stack software projects for clients across Africa.'},
  {when:'Prior',role:'Data Analytics',title:'Helioustin',desc:'Data analysis and reporting support, translating operational data into business insight.'},
  {when:'Prior',role:'Wind Turbine Technician',title:'Khusela',desc:'Hands-on technical maintenance that carried the engineering discipline into a systems and data career.'},
  {when:'Ongoing',role:'Freelance & Volunteer',title:'Independent client projects',desc:'Website builds, dashboards, and small-business data tooling delivered as freelance and volunteer engagements.'},
];

const expList = document.getElementById('expList');
if (expList) {
  expList.innerHTML = experience.map(e =>
    '<div class="exp-item reveal">' +
    '<div class="when">' + e.when + '</div>' +
    '<div><span class="role">' + e.role + '</span><h4>' + e.title + '</h4><p>' + e.desc + '</p></div>' +
    '</div>'
  ).join('');
  document.querySelectorAll('.exp-item').forEach(el => revObs.observe(el));
}

// ============ CONTACT WIZARD ============

const steps    = document.querySelectorAll('.wiz-step');
const wizNav   = document.getElementById('wizNav');
const wizDone  = document.getElementById('wizDone');
const wizProg  = document.getElementById('wizProgress');
const wizBack  = document.getElementById('wizBack');
const wizNext  = document.getElementById('wizNext');
const answers  = {};
let current    = 1;

if (steps.length > 0) {
  function showStep(n) {
    steps.forEach(s => s.classList.toggle('active', +s.dataset.step === n));
    if (wizProg) wizProg.textContent = 'Step ' + n + ' of 4';
    if (wizBack) wizBack.style.visibility = n === 1 ? 'hidden' : 'visible';
    if (wizNext) wizNext.textContent = n === 4 ? 'Submit' : 'Continue';
  }
  showStep(current);

  document.querySelectorAll('.wiz-options').forEach(group => {
    group.addEventListener('click', e => {
      if (!e.target.classList.contains('wiz-opt')) return;
      group.querySelectorAll('.wiz-opt').forEach(b => b.classList.remove('picked'));
      e.target.classList.add('picked');
      answers[group.dataset.field] = e.target.textContent;
    });
  });

  if (wizBack) {
    wizBack.addEventListener('click', () => { if (current > 1) { current--; showStep(current); } });
  }

  if (wizNext) {
    wizNext.addEventListener('click', () => {
      const stepEl = document.querySelector('.wiz-step[data-step="' + current + '"]');
      if (stepEl.querySelector('.wiz-options') && !stepEl.querySelector('.wiz-opt.picked')) return;
      if (current === 4) {
        const form = document.getElementById('contactForm');
        if (!form.checkValidity()) { form.reportValidity(); return; }
        answers.from_name  = document.getElementById('cname').value;
        answers.from_email = document.getElementById('cemail').value;
        answers.message    = document.getElementById('cmsg').value;

        if (typeof emailjs !== 'undefined') {
          emailjs.init('azTDkHpSwV0iNYyjz');
          Promise.all([
            emailjs.send('service_c9ehbom', 'template_bg9p59g', answers),
            emailjs.send('service_c9ehbom', 'template_vm99lob', answers)
          ])
          .then(() => console.log('Both emails sent successfully.'))
          .catch(err => console.error('EmailJS error:', err));
        }

        steps.forEach(s => s.classList.remove('active'));
        if (wizNav) wizNav.style.display = 'none';
        if (wizDone) wizDone.classList.add('active');
        return;
      }
      current++;
      showStep(current);
    });
  }
}