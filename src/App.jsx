import React, { useState } from 'react';
import { Menu, X, ArrowRight, Github, Linkedin, Mail, ExternalLink, Award, Briefcase } from 'lucide-react';

export default function Portfolio() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState('home');
    const [imageUrl, setImageUrl] = useState('');
    const [imageError, setImageError] = useState('');
    const [portfolioFilter, setPortfolioFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

    const navItems = [
        { label: 'Home', id: 'home' },
        { label: 'Work', id: 'portfolio' },
        { label: 'Teaching', id: 'teaching' },
        { label: 'About', id: 'about' },
        { label: 'Contact', id: 'contact' }
    ];

    const projects = [
        { id: 1, title: 'Faith-Based Redemptive Film Series', category: 'Virtual Filmmaking', year: 2024, description: 'Full-CG virtual production film exploring themes of redemption and faith. Features motion capture, lighting design, and Unreal Engine workflows.', tools: ['Unreal Engine', 'Maya', 'Motion Capture'], thumbnail: 'bg-gradient-to-br from-purple-400 to-pink-400' },
        { id: 2, title: 'Character Animation & Rigging', category: '3D Animation', year: 2024, description: 'Advanced character rigging and animation pipeline for student projects. Covers skinning, blend shapes, and performance optimization.', tools: ['Maya', 'Python', 'Rigging'], thumbnail: 'bg-gradient-to-br from-blue-400 to-cyan-400' },
        { id: 3, title: 'Chesapeake Public Library Campaign', category: 'Community Project', year: 2023, description: 'Animation series featuring mascot characters Dizzy and Daizy. Produced with students as collaborative community partnership.', tools: ['After Effects', 'Character Design', 'Motion Graphics'], thumbnail: 'bg-gradient-to-br from-yellow-400 to-orange-400' },
        { id: 4, title: 'Digital Special Effects Showcase', category: 'VFX & Motion', year: 2024, description: 'Comprehensive VFX demonstration covering particle systems, fluid dynamics, and pyrotechnics simulation.', tools: ['Houdini', 'Nuke', 'Dynamics'], thumbnail: 'bg-gradient-to-br from-red-400 to-rose-400' },
        { id: 5, title: 'Virginia Zoo Promotional Animation', category: 'Community Project', year: 2024, description: 'Educational animation series for zoo exhibits. Demonstrates animal behavior through stylized 3D animation.', tools: ['Maya', 'ZBrush', 'Mental Ray'], thumbnail: 'bg-gradient-to-br from-green-400 to-emerald-400' },
        { id: 6, title: 'Student Portfolio Showcase', category: 'Student Work', year: 2024, description: 'Curated collection of award-winning student animations from ANIM 460/470 capstone projects.', tools: ['Various', 'Student Directed', 'Exhibition'], thumbnail: 'bg-gradient-to-br from-indigo-400 to-purple-400' },
    ];

    const courses = [
        { code: 'ANIM 213', title: 'Character Design & Animation', desc: 'Foundations of character creation, animation fundamentals, and pipelines.', students: '~25-30' },
        { code: 'ANIM 450', title: 'Digital Special Effects', desc: 'VFX techniques, particle systems, dynamics, and advanced simulation.', students: '~15-20' },
        { code: 'ANIM 415', title: 'Acting for Animators', desc: 'Performance principles, motion capture, and expressive animation.', students: '~20-25' },
        { code: 'ANIM 460/470', title: 'Animation Studio', desc: 'Capstone project course. Students produce portfolio-quality films.', students: '~10-15' }
    ];

    const caseStudies = [
        {
            id: 1,
            title: 'Chesapeake Public Library Partnership',
            year: 2023,
            challenge: 'Library needed engaging promotional content for youth programs',
            solution: 'Developed animation series with students, creating mascot characters and educational content',
            outcome: 'Successfully increased youth program engagement by 40%; became recurring partnership'
        },
        {
            id: 2,
            title: 'Virginia Zoo Educational Initiative',
            year: 2024,
            challenge: 'Zoo wanted dynamic educational content for exhibit interpretations',
            solution: 'Created collaborative project pairing students with zoo educators to develop 3D animal animations',
            outcome: 'Installed animations in 3 permanent exhibits; expanded to include student internships'
        }
    ];

    // Navigation Component
    const Navigation = () => (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="text-2xl font-bold cursor-pointer text-slate-900" onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}>
                    N<span className="text-teal-600">.</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map(item => (
                        <button key={item.id} onClick={() => setCurrentPage(item.id)} className={`font-semibold transition-colors ${currentPage === item.id ? 'text-teal-600' : 'text-slate-600 hover:text-slate-900'}`}>
                            {item.label}
                        </button>
                    ))}
                </div>
                <button className="md:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
            {mobileMenuOpen && (
                <div className="md:hidden bg-slate-50 border-t border-slate-200 py-4">
                    {navItems.map(item => (
                        <button key={item.id} onClick={() => { setCurrentPage(item.id); setMobileMenuOpen(false); }} className="w-full text-left px-6 py-3 text-slate-600 hover:text-teal-600 font-semibold">
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );

    // Footer Component
    const Footer = () => (
        <footer className="bg-slate-900 text-white border-t border-slate-800 py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <p className="text-teal-400 font-bold mb-4">Nathan</p>
                        <p className="text-slate-300">Professor of Art & Animation<br />Regent University, Virginia Beach VA</p>
                    </div>
                    <div>
                        <p className="text-white font-bold mb-4">Quick Links</p>
                        <ul className="space-y-2 text-slate-300">
                            {navItems.map(item => (
                                <li key={item.id}>
                                    <button onClick={() => setCurrentPage(item.id)} className="hover:text-teal-400 transition-colors">
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-white font-bold mb-4">Connect</p>
                        <div className="flex gap-4 mb-4">
                            <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors"><Github size={20} /></a>
                            <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors"><Mail size={20} /></a>
                        </div>
                        <p className="text-slate-400 text-sm">Available for collaborations and inquiries</p>
                    </div>
                </div>
                <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
                    <p>&copy; 2025 Nathan. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );

    // HOME PAGE
    const HomePage = () => (
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 text-slate-900">
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-8 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl">
                    <div>
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-teal-600 to-slate-900 animate-fadeIn">
                            Nathan
                        </h1>
                        <p className="text-2xl md:text-3xl font-light mb-8 text-slate-700 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                            Professor • Filmmaker • Animation Director
                        </p>
                        <p className="text-lg text-slate-600 mb-12 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                            Specializing in 3D animation, virtual filmmaking, and educational innovation at Regent University
                        </p>
                        <button onClick={() => setCurrentPage('portfolio')} className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
                            Explore Work <ArrowRight size={20} />
                        </button>
                    </div>
                    <div className="flex justify-center animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                        {imageUrl && !imageError ? (
                            <img src={imageUrl} alt="Nathan" onError={() => setImageError('Failed to load')} className="w-full max-w-md h-auto rounded-2xl shadow-2xl object-cover" />
                        ) : (
                            <div className="w-full max-w-md bg-gradient-to-br from-slate-200 to-blue-200 rounded-2xl shadow-2xl flex items-center justify-center p-6">
                                <div className="text-slate-600 text-center">
                                    <p className="text-lg font-semibold mb-4">Add Your Photo</p>
                                    <input type="text" placeholder="Paste image URL here" value={imageUrl} onChange={(e) => { setImageUrl(e.target.value); setImageError(''); }} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600 mb-3" />
                                    {imageError && <p className="text-red-600 text-xs mb-3">{imageError}</p>}
                                    <p className="text-xs text-slate-500">Upload to imgur.com, copy link, paste here</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-teal-500 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-teal-500 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </section>
            <section className="py-24 px-6 bg-slate-100/50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-bold mb-4 text-slate-900">Featured Work</h2>
                    <p className="text-slate-600 mb-16 text-lg">Selected projects showcasing animation, filmmaking, and digital innovation</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {projects.slice(0, 4).map((project) => (
                            <div key={project.id} onClick={() => { setCurrentPage('portfolio'); setSelectedProject(project.id); }} className="group cursor-pointer bg-white rounded-lg overflow-hidden hover:shadow-2xl hover:shadow-teal-400/30 transition-all duration-300 transform hover:scale-105 border border-slate-200">
                                <div className={`aspect-video ${project.thumbnail} flex items-center justify-center relative overflow-hidden`}>
                                    <div className="relative z-10 text-4xl font-bold text-white/50 group-hover:text-white/100 transition-all">?</div>
                                </div>
                                <div className="p-6">
                                    <p className="text-teal-600 text-sm font-semibold mb-2">{project.category}</p>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">{project.title}</h3>
                                    <p className="text-slate-500">{project.year}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => setCurrentPage('portfolio')} className="px-6 py-3 border-2 border-teal-600 text-teal-600 hover:bg-teal-50 rounded-lg font-semibold transition-all flex items-center gap-2">
                        View Full Portfolio <ArrowRight size={18} />
                    </button>
                </div>
            </section>
            <section className="py-24 px-6 bg-white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl font-bold mb-8 text-slate-900">Teaching Philosophy</h2>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        I believe in transforming academic coursework into professional practice environments. My approach bridges the gap between theory and industry reality, enabling students to build portfolio-ready work while mastering fundamental skills. Through innovative curriculum design, hands-on projects, and community partnerships, I create spaces where intrinsic motivation flourishes and students emerge as industry-ready creators.
                    </p>
                    <button onClick={() => setCurrentPage('teaching')} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105">
                        Explore Teaching Work <ArrowRight size={18} />
                    </button>
                </div>
            </section>
        </div>
    );

    // PORTFOLIO PAGE
    const PortfolioPage = () => (
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 pt-32 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                {!selectedProject ? (
                    <>
                        <h1 className="text-6xl font-bold mb-8 text-slate-900">Portfolio</h1>
                        <p className="text-xl text-slate-600 mb-12">Explore a comprehensive collection of animation, filmmaking, and digital projects</p>
                        <div className="flex flex-wrap gap-3 mb-12">
                            {['all', 'Virtual Filmmaking', '3D Animation', 'VFX & Motion', 'Community Project', 'Student Work'].map(cat => (
                                <button key={cat} onClick={() => setPortfolioFilter(cat)} className={`px-4 py-2 rounded-lg font-semibold transition-all ${portfolioFilter === cat ? 'bg-teal-600 text-white' : 'bg-white text-slate-900 border border-slate-300 hover:border-teal-600'}`}>
                                    {cat === 'all' ? 'All Projects' : cat}
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.filter(p => portfolioFilter === 'all' || p.category === portfolioFilter).map((project) => (
                                <div key={project.id} onClick={() => setSelectedProject(project.id)} className="group cursor-pointer bg-white rounded-lg overflow-hidden hover:shadow-2xl transition-all border border-slate-200">
                                    <div className={`aspect-video ${project.thumbnail} flex items-center justify-center`}>
                                        <div className="text-4xl font-bold text-white/50 group-hover:text-white/100 transition-all">?</div>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-teal-600 text-sm font-semibold mb-2">{project.category}</p>
                                        <h3 className="text-lg font-bold text-slate-900 mb-3">{project.title}</h3>
                                        <p className="text-slate-600 text-sm mb-4">{project.description.substring(0, 80)}...</p>
                                        <button className="text-teal-600 font-semibold text-sm hover:text-teal-700 flex items-center gap-2">
                                            View Project <ExternalLink size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div>
                        <button onClick={() => setSelectedProject(null)} className="mb-8 px-4 py-2 border border-slate-300 text-slate-900 hover:bg-slate-100 rounded-lg font-semibold">
                            ? Back to Portfolio
                        </button>
                        {projects.map(p => p.id === selectedProject && (
                            <div key={p.id} className="bg-white rounded-lg overflow-hidden border border-slate-200">
                                <div className={`aspect-video ${p.thumbnail}`}></div>
                                <div className="p-12">
                                    <div className="max-w-3xl">
                                        <p className="text-teal-600 font-bold text-sm mb-2">{p.category}</p>
                                        <h1 className="text-5xl font-bold text-slate-900 mb-4">{p.title}</h1>
                                        <p className="text-slate-600 text-lg mb-8">{p.year}</p>
                                        <p className="text-slate-700 text-lg leading-relaxed mb-8">{p.description}</p>
                                        <div className="mb-8">
                                            <h3 className="text-xl font-bold text-slate-900 mb-4">Tools & Technologies</h3>
                                            <div className="flex flex-wrap gap-3">
                                                {p.tools.map(tool => (
                                                    <span key={tool} className="px-4 py-2 bg-teal-100 text-teal-700 rounded-lg font-semibold text-sm">{tool}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    // TEACHING PAGE
    const TeachingPage = () => (
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 pt-32 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-6xl font-bold mb-8 text-slate-900">Teaching & Innovation</h1>

                <section className="mb-24 bg-white rounded-lg p-12 border border-slate-200">
                    <h2 className="text-4xl font-bold mb-6 text-slate-900">Philosophy</h2>
                    <p className="text-lg text-slate-700 leading-relaxed mb-6">
                        I transform academic coursework into professional practice environments. By integrating innovative curriculum design, hands-on projects, and real-world partnerships, I bridge the gap between theory and industry reality. This approach enables students to build portfolio-ready work while mastering fundamental skills, creating spaces where intrinsic motivation flourishes.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-lg">
                            <h3 className="font-bold text-slate-900 mb-2">Industry-Ready Skills</h3>
                            <p className="text-slate-600 text-sm">Students graduate with portfolio-quality work and professional pipelines</p>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-lg">
                            <h3 className="font-bold text-slate-900 mb-2">Community Partnerships</h3>
                            <p className="text-slate-600 text-sm">Real-world projects with museums, zoos, and cultural institutions</p>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-lg">
                            <h3 className="font-bold text-slate-900 mb-2">Innovation First</h3>
                            <p className="text-slate-600 text-sm">Developing custom tools and workflows to enhance student learning</p>
                        </div>
                    </div>
                </section>

                <section className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-slate-900">Case Studies</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {caseStudies.map(study => (
                            <div key={study.id} className="bg-white rounded-lg p-8 border border-slate-200">
                                <p className="text-teal-600 font-bold text-sm mb-2">{study.year}</p>
                                <h3 className="text-2xl font-bold text-slate-900 mb-6">{study.title}</h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Challenge</p>
                                        <p className="text-slate-600">{study.challenge}</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Solution</p>
                                        <p className="text-slate-600">{study.solution}</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Outcome</p>
                                        <p className="text-slate-600">{study.outcome}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-slate-900">Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {courses.map((course, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-lg border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all">
                                <p className="text-teal-600 font-bold text-sm mb-2">{course.code}</p>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{course.title}</h3>
                                <p className="text-slate-600 mb-4">{course.desc}</p>
                                <p className="text-slate-500 text-sm">Typical Enrollment: {course.students}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-12 border border-slate-200">
                    <h2 className="text-3xl font-bold mb-4 text-slate-900">Innovative Tools</h2>
                    <p className="text-slate-700 mb-6">I develop custom applications to enhance student workflows and engagement:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-bold text-slate-900 mb-2">Production Suite</h3>
                            <p className="text-slate-600 text-sm">Comprehensive film/animation workflow management application</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 mb-2">StudyQuest</h3>
                            <p className="text-slate-600 text-sm">Gamified assignment tracking and progress visualization</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );

    // ABOUT PAGE
    const AboutPage = () => (
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 pt-32 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-6xl font-bold mb-12 text-slate-900">About Nathan</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    <div className="md:col-span-2">
                        <div className="bg-white p-8 rounded-lg border border-slate-200">
                            <h2 className="text-3xl font-bold mb-6 text-slate-900">Professional Journey</h2>
                            <p className="text-slate-700 leading-relaxed mb-6">
                                With decades of experience in animation, filmmaking, and digital production, I've worked across multiple disciplines from equipment management to program coordination, visual effects direction, and educational innovation. My career has been driven by a passion for bridging the gap between academic learning and professional practice.
                            </p>
                            <p className="text-slate-700 leading-relaxed mb-6">
                                As an Assistant Professor at Regent University, I lead the animation program with a focus on preparing students for industry roles through hands-on, project-based learning. My approach combines rigorous technical training with real-world community partnerships, enabling students to graduate with portfolio-ready work and professional experience.
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                I'm passionate about emerging technologies, including motion capture, virtual production, and game engine workflows. My research focuses on how educational innovation—through custom tools, curriculum design, and community collaboration—can prepare the next generation of animation professionals.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-lg border border-slate-200">
                            <Award className="text-teal-600 mb-3" size={28} />
                            <h3 className="font-bold text-slate-900 mb-2">Award-Winning</h3>
                            <p className="text-slate-600 text-sm">Recognized for excellence in animation and filmmaking</p>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-lg border border-slate-200">
                            <Briefcase className="text-teal-600 mb-3" size={28} />
                            <h3 className="font-bold text-slate-900 mb-2">Industry Expert</h3>
                            <p className="text-slate-600 text-sm">20+ years across animation, VFX, and game engines</p>
                        </div>
                    </div>
                </div>

                <section className="mb-24">
                    <h2 className="text-3xl font-bold mb-8 text-slate-900">Expertise Areas</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['3D Modeling', 'Character Animation', 'Motion Capture', 'Virtual Filmmaking', 'Visual Effects', 'Lighting & Rendering', 'Maya', 'Houdini', 'Unreal Engine', 'Curriculum Design', 'Educational Technology', 'Game Engine Workflows'].map(skill => (
                            <div key={skill} className="bg-white p-4 rounded-lg border border-slate-300 text-center">
                                <p className="text-slate-900 font-semibold">{skill}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-white rounded-lg p-12 border border-slate-200">
                    <h2 className="text-3xl font-bold mb-8 text-slate-900">Recognition</h2>
                    <div className="space-y-6">
                        <div className="border-l-4 border-teal-600 pl-6">
                            <p className="font-bold text-slate-900">Award Name • Year</p>
                            <p className="text-slate-600">Award description and significance</p>
                        </div>
                        <div className="border-l-4 border-teal-600 pl-6">
                            <p className="font-bold text-slate-900">Festival Selection • Year</p>
                            <p className="text-slate-600">Festival name and project details</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );

    // CONTACT PAGE
    const ContactPage = () => (
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 pt-32 pb-12 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-6xl font-bold mb-8 text-slate-900">Get In Touch</h1>
                <p className="text-xl text-slate-600 mb-12">Available for collaborations, speaking engagements, and innovative projects</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <div className="bg-white rounded-lg p-8 border border-slate-200 mb-6">
                            <h3 className="font-bold text-slate-900 mb-4">Contact Information</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-slate-600 text-sm">Email</p>
                                    <a href="mailto:your.email@regent.edu" className="text-teal-600 font-semibold hover:text-teal-700">your.email@regent.edu</a>
                                </div>
                                <div>
                                    <p className="text-slate-600 text-sm">Location</p>
                                    <p className="text-slate-900 font-semibold">Regent University<br />Virginia Beach, VA</p>
                                </div>
                                <div>
                                    <p className="text-slate-600 text-sm">Office Hours</p>
                                    <p className="text-slate-900 font-semibold">By appointment</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-8 border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4">Connect</h3>
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 bg-slate-100 hover:bg-teal-100 rounded-lg flex items-center justify-center transition-colors"><Github size={20} className="text-slate-700" /></a>
                                <a href="#" className="w-12 h-12 bg-slate-100 hover:bg-teal-100 rounded-lg flex items-center justify-center transition-colors"><Linkedin size={20} className="text-slate-700" /></a>
                                <a href="#" className="w-12 h-12 bg-slate-100 hover:bg-teal-100 rounded-lg flex items-center justify-center transition-colors"><Mail size={20} className="text-slate-700" /></a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-8 border border-slate-200">
                        <h3 className="font-bold text-slate-900 mb-6">Send a Message</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-slate-900 font-semibold mb-2">Name</label>
                                <input type="text" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600" />
                            </div>
                            <div>
                                <label className="block text-slate-900 font-semibold mb-2">Email</label>
                                <input type="email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600" />
                            </div>
                            <div>
                                <label className="block text-slate-900 font-semibold mb-2">Message</label>
                                <textarea value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} rows={5} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"></textarea>
                            </div>
                            <button onClick={() => { alert('Message sent! This is a demo. In production, connect to Formspree or Netlify Forms.'); setContactForm({ name: '', email: '', message: '' }); }} className="w-full px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold transition-all">
                                Send Message
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'portfolio' && <PortfolioPage />}
            {currentPage === 'teaching' && <TeachingPage />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'contact' && <ContactPage />}
            <Footer />
            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
        </div>
    );
}