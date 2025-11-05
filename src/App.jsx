import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Fixed: Use direct Unsplash URLs (no `import` of remote images).
const heroImage = "https://images.unsplash.com/photo-1581093588401-22c3c4a6f4e0?auto=format&fit=crop&w=1600&q=80";
const milestoneImage = "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=1600&q=80";
const teamworkImage = "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=1600&q=80";
const learningImage = "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen font-[Inter] bg-gradient-to-b from-pink-50 via-white to-pink-100 text-gray-800 overflow-hidden">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-md">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ rotate: 15 }} className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">E</motion.div>
              <div>
                <div className="font-semibold text-lg tracking-wide">EPCOMON</div>
                <div className="text-xs text-gray-500">Driving Excellence — TMO Magenta</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {[
                { name: "About", path: "/" },
                { name: "Milestones", path: "/milestones" },
                { name: "Quality", path: "/insights" },
                { name: "Growth Hive", path: "/learning" },
                { name: "HER Impact", path: "/team" },
                { name: "Josh & Guests", path: "/culture" },
              ].map((item) => (
                <NavLink key={item.name} to={item.path} className={({ isActive }) =>
                    `transition-all hover:text-pink-600 ${isActive ? 'text-pink-600 font-semibold' : 'text-gray-700'}`}>{item.name}</NavLink>
              ))}
              <NavLink to="/contact" className="ml-4 px-4 py-2 bg-pink-600 text-white rounded-md shadow-md hover:bg-pink-700 transition">Contact</NavLink>
            </nav>
          </div>
        </header>

        <main className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<AnimatedPage><About /></AnimatedPage>} />
              <Route path="/milestones" element={<AnimatedPage><Milestones /></AnimatedPage>} />
              <Route path="/insights" element={<AnimatedPage><Insights /></AnimatedPage>} />
              <Route path="/learning" element={<AnimatedPage><Learning /></AnimatedPage>} />
              <Route path="/team" element={<AnimatedPage><HerImpact /></AnimatedPage>} />
              <Route path="/culture" element={<AnimatedPage><Culture /></AnimatedPage>} />
              <Route path="/contact" element={<AnimatedPage><Contact /></AnimatedPage>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

function AnimatedPage({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.8, ease: "easeInOut" }} className="min-h-[85vh] flex items-center justify-center px-6 py-16">
      {children}
    </motion.div>
  );
}

const PageLayout = ({ title, subtitle, image, children }) => (
  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: "easeOut" }} className="relative max-w-6xl w-full text-center bg-white/95 rounded-3xl shadow-2xl overflow-hidden border border-pink-100">
    {image && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} className="absolute inset-0 w-full h-full"><img src={image} alt="section visual" className="w-full h-full object-cover opacity-20" /></motion.div>}
    <div className="relative z-10 p-12">
      <motion.h1 layoutId={title} className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-4 drop-shadow-sm">{title}</motion.h1>
      <p className="text-gray-600 text-lg mb-6">{subtitle}</p>
      <div className="text-gray-700 text-lg leading-relaxed space-y-4">{children}</div>
    </div>
  </motion.div>
);

const Stat = ({ title, value }) => (
  <motion.div whileHover={{ scale: 1.1, rotate: 2 }} className="p-6 bg-gradient-to-br from-pink-100 to-white rounded-xl shadow-md border border-pink-200">
    <div className="text-sm text-gray-500 font-medium">{title}</div>
    <div className="mt-2 text-3xl font-extrabold text-pink-600">{value}</div>
  </motion.div>
);

const Person = ({ name, role, desc }) => (
  <motion.div whileHover={{ y: -10, scale: 1.05 }} transition={{ duration: 0.3 }} className="p-6 bg-white rounded-xl shadow-lg border border-pink-100 text-center">
    <motion.div whileHover={{ rotate: 10 }} className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-md">{name[0]}</motion.div>
    <div className="mt-4 font-semibold text-lg text-pink-700">{name}</div>
    <div className="text-sm text-gray-500">{role}</div>
    <p className="mt-2 text-sm text-gray-600">{desc}</p>
  </motion.div>
);

const About = () => (
  <PageLayout title="About EPCOMON" subtitle="Driving Excellence in Deliverables" image={heroImage}>
    <p>Transforming ideas into exceptional deliverables through innovation and excellence. Deliverables include ECRs, Solution Improvements, User Stories, and Automations — building the foundation for next-gen efficiency.</p>
  </PageLayout>
);

const Milestones = () => (
  <PageLayout title="Modernization Milestones" subtitle="Innovating Tomorrow" image={milestoneImage}>
    <ul className="list-disc text-left max-w-xl mx-auto space-y-2">
      <li>EOC-ECM Containerization & EntraID Integration POC</li>
      <li>NeLS Upgrade to 2.20</li>
      <li>ADPLM Upgrade (Log4j vulnerability mitigation)</li>
      <li>JMX Exporter POC for OM Application</li>
      <li>License Server setup for local dev</li>
      <li>DevOps Enhancements: AWS migration, GitLab auth improvements</li>
    </ul>
  </PageLayout>
);

const Insights = () => (
  <PageLayout title="Unlocking Potential" subtitle="Achievements & Quality Insights" image={teamworkImage}>
    <p>EPCOMON secured 6th place in Ericsson's Enterprise Promptathon. Developed 6 N365 assets, contributed 21 ideas for SimpliAutomate 2.0 (60% of MANA ideas).</p>
    <div className="mt-8 grid sm:grid-cols-3 gap-6">
      <Stat title="PBIs Delivered" value="98" />
      <Stat title="EPCOMON PBIs" value="55" />
      <Stat title="Defects Handled" value="237" />
    </div>
  </PageLayout>
);

const Learning = () => (
  <PageLayout title="Growth Hive" subtitle="Collaborative Knowledge Building" image={learningImage}>
    <p>738+ hours of learning covering Cloud, AI, Kubernetes, AngularJS, NodeJS, and GenAI playground engagement. Active participation in SEED, LEARN TO LEAD, and EricssonCare sessions — building a learning ecosystem.</p>
  </PageLayout>
);

const HerImpact = () => (
  <PageLayout title="'HER' Impact" subtitle="Empowered Women, Empowering Teams" image={teamworkImage}>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
      <Person name="Bhuvana" role="OM Lead" desc="Streamlining operations and building innovation tools like Efficienza & SimpliAutomate." />
      <Person name="Deepa" role="EPC Lead" desc="Ensuring EPC stability with deep technical insight." />
      <Person name="Deepthi" role="Skill Upliftment Lead" desc="Driving team growth through cross-domain training." />
      <Person name="Teenee" role="Jira Defects Lead" desc="Delivering 100% quality by managing defect resolutions." />
    </div>
  </PageLayout>
);

const Culture = () => (
  <PageLayout title="Josh Ambassadors & Guest Voice" subtitle="Culture & Leadership" image={heroImage}>
    <p>EPCOMON spreads JOSH across events like MANA CSS Offshore, Driving SDEA, Festive Celebrations, and Voice Action Teams. We celebrate collaboration and leadership that energizes every member.</p>
  </PageLayout>
);

const Contact = () => (
  <PageLayout title="Contact Us" subtitle="We'd love to hear from you" image={milestoneImage}>
    <div className="space-y-2">
      <p>Email: <a href="mailto:herimpact@epcomon.com" className="text-pink-600 hover:underline">herimpact@epcomon.com</a></p>
      <p>Phone: <span className="font-medium">+123-456-7890</span></p>
      <p>Website: <a href="https://epcomon.com" className="text-pink-600 hover:underline">epcomon.com</a></p>
    </div>
  </PageLayout>
);