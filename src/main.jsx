import React,{useState}from'react';import{createRoot}from'react-dom/client';import{motion,MotionConfig}from'motion/react';import{ArrowUpRight,Terminal,Database,Server,Layers,Sun,Moon,Code2,Shield,Menu,X,Copy,Briefcase,GraduationCap,MapPin,Download}from'lucide-react';import './style.css';import './interactions.css';
import OrbitalScene from './OrbitalScene.jsx';
const profile={
  name:'Dhanvan Kumar',
  role:'Java Backend Developer | Full-Stack Developer',
  email:'dhanvankumarspk@gmail.com',
  phone:'8873835374',
  location:'Patna, Bihar, India',
  github:'https://github.com/dhanvankumar07',
  linkedin:'https://linkedin.com/in/dhanvan-connect07',
  resume:'/dhanvan-kumar-resume.png'
};
const skillGroups=[
  {title:'Programming',items:['Java','JavaScript','Object-Oriented Programming (OOP)']},
  {title:'Backend',items:['Java','Node.js','Express.js','REST APIs','JWT authentication']},
  {title:'Frontend',items:['React.js','HTML5','CSS3','Responsive UI development']},
  {title:'Database',items:['MongoDB','MySQL','Basic PostgreSQL']},
  {title:'Tools',items:['Git','GitHub','VS Code']}
];
const projects=[
  {
    name:'Travel & Accommodation Booking Platform',
    type:'01 / FULL STACK',
    desc:'A MERN-style booking platform for travel and accommodation with authentication, listings and booking management.',
    stack:['React','Node.js','Express.js','MongoDB'],
    details:'Built an Airbnb-style experience with JWT authentication and role-based authorization. It includes property listings, search and availability workflows, booking management, REST APIs and MongoDB-backed data models for listings and user bookings.',
    icon:Layers
  },
  {
    name:'AI Assistant Application',
    type:'02 / AI INTEGRATION',
    desc:'An assistant application that provides interactive, real-time conversations using open-source AI models.',
    stack:['JavaScript','REST API','Open Source LLM','Chat UI'],
    details:'Developed an interactive chat frontend and REST API integration. The implementation supports prompt processing, response generation and a real-time conversational interface, with local LLM inference explored through Ollama/Mistral.',
    icon:Shield
  },
  {
    name:'School Management System',
    type:'03 / FULL STACK',
    desc:'A role-based school platform designed for administrators, teachers, students and parents.',
    stack:['React','REST APIs','Role-Based Access','Database'],
    details:'The resume identifies this as a full-stack project area and includes role-based access, account verification and password recovery workflows. Detailed implementation status should be confirmed before presenting any features as live.',
    icon:Database
  }
];
function App(){const[light,L]=useState(false),[menu,M]=useState(false),[selected,S]=useState(null),[cmd,C]=useState(''),[lines,T]=useState(['Welcome to my workspace. Type help to explore.']),[node,N]=useState(0),[copied,Q]=useState(false);const nodes=[['Browser','React UI','Accessible components, routing and client state.'],['API','Node.js service','Validation, authentication and authorization.'],['Database','MongoDB / SQL','Structured persistence and relational queries.'],['Storage','Object storage','Private file access through authorized requests.']];function run(e){e.preventDefault();let k=cmd.trim().toLowerCase();let answers={help:'Commands: about, skills, projects, architecture, experience, education, contact, clear',about:'Dhanvan Kumar — Java Backend Developer and Full-Stack Developer.',skills:'Java / JavaScript / React / Node.js / Express.js / MongoDB / SQL / Git',projects:'Explore the selected work section below.',architecture:'React → API → MongoDB / SQL / Object storage',experience:'Full Stack Developer Intern · Perseverex LLP · Feb 2026 - Oct 2026',education:'B.Tech, Computer Science & Engineering · NIMS University Rajasthan, Jaipur · 2026',contact:profile.email};T(k==='clear'?[]:[...lines,'$ '+cmd,answers[k]||'Unknown command. Try help.']);C('')}
return <MotionConfig reducedMotion="user"><div className={'site '+(light?'light':'')}><header><a className="brand" href="#home"><Code2/> DK<span>folio.</span></a><nav className={menu?'open':''}>{[{label:'Projects',id:'projects'},{label:'Skills',id:'skills'},{label:'Architecture',id:'architecture'},{label:'Terminal',id:'terminal'},{label:'Experience',id:'experience'},{label:'Contact',id:'contact'}].map(x=><a key={x.id} href={'#'+x.id} onClick={()=>M(false)}>{x.label}</a>)}</nav><div className="controls"><button aria-label="Toggle theme" onClick={()=>L(!light)}>{light?<Moon/>:<Sun/>}</button><button className="mobile" aria-label="Toggle navigation" onClick={()=>M(!menu)}>{menu?<X/>:<Menu/>}</button></div></header><main id="home"><motion.section className="hero" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}><div><div className="eyebrow"><i/> {profile.role.toUpperCase()}</div><h1>I build things<br/>that <em>work.</em></h1><p>Hi, I'm {profile.name}. I build practical interfaces, reliable REST APIs and data-backed applications with Java, React, Node.js and modern databases.</p><div className="actions"><a className="primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="secondary" href="/dhanvan-kumar-resume.png" download><Download size={18}/> Download resume</a></div></div><OrbitalScene/></motion.section><div className="strip">ENGINEERING WITH INTENT <span>REACT · JAVA · NODE.JS · SQL · GIT</span></div><section id="projects"><div className="sectionhead"><div><small>01 / SELECTED WORK</small><h2>Proof over promises.</h2></div><p>Explore the decisions behind the interface.</p></div><div className="grid">{projects.map((p,i)=><motion.article key={p.name} className="card" whileHover={{y:-4}} transition={{duration:.14,ease:'easeOut'}}><div className="projectart"><p.icon size={68} strokeWidth={1}/><span>{p.type}</span></div><h3>{p.name}</h3><p>{p.desc}</p><div className="pills">{p.stack.map(s=><span key={s}>{s}</span>)}</div><button className="textbtn" onClick={()=>S(selected===i?null:i)} aria-expanded={selected===i}>{selected===i?'Close case study':'Explore case study'} <ArrowUpRight size={16}/></button>{selected===i&&<p className="detail">{p.details}</p>}</motion.article>)}</div></section><section id="architecture"><small>02 / SYSTEM THINKING</small><h2>Under the hood.</h2><p>Explore a full-stack architecture, one layer at a time.</p><div className="architecture"><div className="nodes">{nodes.map((n,i)=><button key={n[0]} className={node===i?'active':''} onClick={()=>N(i)} aria-pressed={node===i}>{React.createElement([Code2,Server,Database,Layers][i],{size:24})}<strong>{n[0]}</strong><small>{n[1]}</small></button>)}</div><div className="detail"><h3>{nodes[node][1]}</h3><p>{nodes[node][2]}</p></div></div></section><section id="skills"><small>SKILL ECOSYSTEM</small><h2>Tools I use.</h2><div className="skills">{skillGroups.map(group=><article key={group.title}><h3>{group.title}</h3><div className="pills">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section><section id="terminal"><small>03 / INTERACTIVE PLAYGROUND</small><h2>Talk to my terminal.</h2><div className="terminal"><div className="terminalbar"><b/><b/><b/><span>portfolio — interactive shell simulation</span></div><div className="output" role="log">{lines.map((l,i)=><div key={i}>{l}</div>)}</div><form onSubmit={run}><label htmlFor="command">guest@dev:~$</label><input id="command" value={cmd} onChange={e=>C(e.target.value)} placeholder="help" autoComplete="off"/><button type="submit">Run ↵</button></form></div></section><section id="experience"><small>04 / BACKGROUND</small><h2>Experience & education.</h2><div className="timeline"><article><Briefcase/><div><small>FEB 2026 - OCT 2026</small><h3>Full Stack Developer Intern</h3><p>Perseverex LLP · Developed and maintained user interfaces and backend workflows for web applications.</p></div></article><article><GraduationCap/><div><small>2026</small><h3>B.Tech, Computer Science & Engineering</h3><p>NIMS University Rajasthan, Jaipur · B.Tech batch 2026.</p></div></article><article><GraduationCap/><div><small>2019 · 66.64%</small><h3>Class XII</h3><p>H/S Rajapakar, Vaishali, Bihar.</p></div></article></div></section><section id="contact" className="contact"><small>05 / GET IN TOUCH</small><h2>Let's build something.</h2><p><MapPin size={16}/> {profile.location}</p><p>{profile.name} · {profile.role}</p><div className="contact-actions"><a className="primary" href={'mailto:'+profile.email}>Email me <ArrowUpRight/></a><a className="secondary" href={'tel:+91'+profile.phone}>Call / WhatsApp</a><button onClick={async()=>{try{await navigator.clipboard.writeText(profile.email);Q(true)}catch{Q(false)}}}><Copy size={16}/>{copied?'Copied':'Copy email'}</button></div><div className="actions">{[['GitHub',profile.github],['LinkedIn',profile.linkedin],['Resume',profile.resume]].map(x=><a key={x[0]} className="secondary" href={x[1]} target={x[0]==='Resume'?undefined:'_blank'} rel="noreferrer">{x[0]} <ArrowUpRight size={16}/></a>)}</div></section></main><footer>Built with React · Designed for humans.</footer></div></MotionConfig>};createRoot(document.getElementById('root')).render(<App/>);
