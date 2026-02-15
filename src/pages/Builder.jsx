import { useState, useEffect } from 'react';

import ResumePreview from '../components/Resume/ResumePreview';
import { Plus, Trash2, Wand2, CheckCircle, AlertCircle, ChevronDown, ChevronUp, Sparkles, Github, ExternalLink, Info } from 'lucide-react';
import { calculateATSScore } from '../utils/atsScoring';
import { analyzeBulletPoint } from '../utils/guidance';
import TagInput from '../components/Forms/TagInput';
import TemplateSelector from '../components/Resume/TemplateSelector';
import ColorPicker from '../components/Resume/ColorPicker';
import CircularScore from '../components/Resume/CircularScore';
import { COLORS } from '../utils/constants';

const Builder = () => {
    // Initial state updated to support object-based skills and detailed projects
    const [resumeData, setResumeData] = useState({
        personal: { name: '', email: '', phone: '', location: '' },
        links: { linkedin: '', github: '' },
        summary: '',
        education: [],
        experience: [],
        projects: [],
        skills: { technical: [], soft: [], tools: [] } // Changed from string to object
    });

    const [atsScore, setAtsScore] = useState({ score: 0, suggestions: [] });
    const [selectedTemplate, setSelectedTemplate] = useState('classic');
    const [selectedColor, setSelectedColor] = useState('hsl(168, 60%, 40%)'); // Default Teal
    const [activeGuidance, setActiveGuidance] = useState({});
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);
    const [expandedProject, setExpandedProject] = useState(null); // Track expanded project accordion


    // Load and Migrate Data
    useEffect(() => {
        const savedData = localStorage.getItem('resumeBuilderData');
        const savedTemplate = localStorage.getItem('resumeBuilderTemplate');
        const savedColor = localStorage.getItem('resumeBuilderColor');

        if (savedData) {
            const parsed = JSON.parse(savedData);
            // Migration: Ensure skills is an object with correct arrays
            if (!parsed.skills || typeof parsed.skills === 'string') {
                const skillsString = typeof parsed.skills === 'string' ? parsed.skills : '';
                parsed.skills = {
                    technical: skillsString ? skillsString.split(',').map(s => s.trim()).filter(Boolean) : [],
                    soft: [],
                    tools: []
                };
            } else if (typeof parsed.skills === 'object') {
                // Ensure all arrays exist
                parsed.skills.technical = Array.isArray(parsed.skills.technical) ? parsed.skills.technical : [];
                parsed.skills.soft = Array.isArray(parsed.skills.soft) ? parsed.skills.soft : [];
                parsed.skills.tools = Array.isArray(parsed.skills.tools) ? parsed.skills.tools : [];
            }
            // Ensure projects have techStack array
            if (parsed.projects) {
                parsed.projects = parsed.projects.map(p => ({
                    ...p,
                    techStack: p.techStack || []
                }));
            }
            setResumeData(parsed);
        }
        if (savedTemplate) {
            setSelectedTemplate(savedTemplate);
        }
        if (savedColor) {
            setSelectedColor(savedColor);
        }
    }, []);

    // Save Data
    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
        setAtsScore(calculateATSScore(resumeData));
    }, [resumeData]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderTemplate', selectedTemplate);
    }, [selectedTemplate]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderColor', selectedColor);
    }, [selectedColor]);

    // Field Handlers
    const handlePersonalChange = (e) => {
        const { name, value } = e.target;
        setResumeData(prev => ({ ...prev, personal: { ...prev.personal, [name]: value } }));
    };

    const handleLinksChange = (e) => {
        const { name, value } = e.target;
        setResumeData(prev => ({ ...prev, links: { ...prev.links, [name]: value } }));
    };

    // Generic Array Handler
    const handleArrayChange = (section, index, field, value) => {
        setResumeData(prev => {
            const newSection = [...prev[section]];
            newSection[index] = { ...newSection[index], [field]: value };
            return { ...prev, [section]: newSection };
        });

        if (field === 'description') {
            const suggestions = analyzeBulletPoint(value);
            setActiveGuidance(prev => ({ ...prev, [`${section}-${index}`]: suggestions }));
        }
    };

    // Skills Handlers
    const handleAddSkill = (category, skill) => {
        setResumeData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: [...prev.skills[category], skill]
            }
        }));
    };

    const handleRemoveSkill = (category, skillToRemove) => {
        setResumeData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: prev.skills[category].filter(s => s !== skillToRemove)
            }
        }));
    };

    const suggestSkills = () => {
        setLoadingSuggestions(true);
        setTimeout(() => {
            setResumeData(prev => ({
                ...prev,
                skills: {
                    technical: [...new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])],
                    soft: [...new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])],
                    tools: [...new Set([...prev.skills.tools, "Git", "Docker", "AWS"])]
                }
            }));
            setLoadingSuggestions(false);
        }, 1000);
    };

    // Project Tech Stack Handlers
    const handleProjectTechAdd = (index, tag) => {
        setResumeData(prev => {
            const newProjects = [...prev.projects];
            const currentStack = newProjects[index].techStack || [];
            if (!currentStack.includes(tag)) {
                newProjects[index] = { ...newProjects[index], techStack: [...currentStack, tag] };
            }
            return { ...prev, projects: newProjects };
        });
    };

    const handleProjectTechRemove = (index, tagToRemove) => {
        setResumeData(prev => {
            const newProjects = [...prev.projects];
            newProjects[index] = {
                ...newProjects[index],
                techStack: newProjects[index].techStack.filter(t => t !== tagToRemove)
            };
            return { ...prev, projects: newProjects };
        });
    };

    // Array Management
    const addArrayItem = (section, template) => {
        setResumeData(prev => {
            const newSection = [...prev[section], template];
            // Auto-expand new project
            if (section === 'projects') setExpandedProject(newSection.length - 1);
            return { ...prev, [section]: newSection };
        });
    };

    const removeArrayItem = (section, index) => {
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index)
        }));
        // Cleanup guidance
        const fieldId = `${section}-${index}`;
        setActiveGuidance(prev => {
            const newState = { ...prev };
            delete newState[fieldId];
            return newState;
        });
        if (section === 'projects' && expandedProject === index) setExpandedProject(null);
    };

    const loadSampleData = () => {
        setResumeData({
            personal: {
                name: 'Alex Developer',
                email: 'alex.developer@example.com',
                phone: '+1 (555) 012-3456',
                location: 'San Francisco, CA'
            },
            links: {
                linkedin: 'linkedin.com/in/alexdev-professional',
                github: 'github.com/alexdev-builds'
            },
            summary: 'Versatile Full Stack Engineer with over 6 years of experience specializing in React, Node.js, and cloud architecture. Proven track record of leading distributed teams to deliver high-performance web applications, scaling systems to support 1M+ active users, and reducing cloud infrastructure costs by 35% through strategic optimization and automated CI/CD pipelines.',
            education: [{
                school: 'Massachusetts Institute of Technology (MIT)',
                degree: 'Bachelor of Science in Computer Science',
                date: '2014 - 2018'
            }],
            experience: [
                {
                    company: 'TechFlow Solutions',
                    role: 'Senior Software Engineer',
                    location: 'Remote',
                    date: '2021 - Present',
                    description: 'Led the development of a microservices architecture that handled 500k+ daily transactions, improving system uptime to 99.99%.\nOptimized frontend performance using React Server Components, resulting in a 40% reduction in initial load times and a 25% increase in user engagement scores.'
                },
                {
                    company: 'Innovative Systems Inc.',
                    role: 'Full Stack Developer',
                    location: 'Palo Alto, CA',
                    date: '2018 - 2021',
                    description: 'Built and maintained a real-time data visualization dashboard used by Fortune 500 clients to monitor global logistics.\nAutomated testing suites with Jest and Cypress, increasing code coverage from 45% to 88% and reducing production bugs by 60%.'
                }
            ],
            projects: [
                {
                    name: 'AI-Powered Portfolio Builder',
                    description: 'Built a generative AI platform using OpenAI API and Next.js that helps users generate custom job descriptions, increasing user conversion by 55%.',
                    date: '2023',
                    link: 'portfolio-ai-demo.com',
                    github: 'github.com/alexdev/ai-builder',
                    techStack: ['Next.js', 'OpenAI', 'Tailwind CSS', 'PostgreSQL']
                },
                {
                    name: 'Distributed Caching Layer',
                    description: 'Engineered a high-performance Redis-based caching system for a high-traffic e-commerce site, reducing database load by 70% during peak sales events.',
                    date: '2022',
                    link: 'cache-layer-docs.io',
                    github: 'github.com/alexdev/redis-node-cache',
                    techStack: ['Node.js', 'Redis', 'Docker', 'AWS']
                }
            ],
            skills: {
                technical: ['JavaScript (ES6+)', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS (Lambda, S3)', 'Docker', 'Kubernetes'],
                soft: ['Technical Leadership', 'Agile Methodology', 'Cross-functional Collaboration', 'Problem Solving'],
                tools: ['Git', 'VS Code', 'Jira', 'Postman', 'Vercel']
            }
        });
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
            <div className="w-full lg:w-1/2 h-full overflow-y-auto bg-gray-50 border-r border-gray-200 p-6 md:p-8">
                <div className="max-w-2xl mx-auto space-y-8">

                    {/* ATS Score & Professional Guidance Panel */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center justify-center md:justify-start">
                                    <Sparkles className="w-5 h-5 mr-2 text-blue-500" />
                                    ATS Optimization
                                </h3>
                                <p className="text-sm text-gray-500">Your resume is being analyzed against 10+ standard ATS rules in real-time.</p>
                            </div>
                            <CircularScore score={atsScore.score} />
                        </div>

                        {atsScore.suggestions.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-gray-50">
                                {atsScore.suggestions.slice(0, 4).map((tip, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl group hover:bg-white hover:shadow-md transition-all duration-200 border border-transparent hover:border-gray-100">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"></div>
                                        <p className="text-xs text-gray-600 leading-tight">{tip}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {atsScore.suggestions.length === 0 && (
                            <div className="p-4 bg-green-50 rounded-xl border border-green-100 text-green-700 flex items-center justify-center gap-3">
                                <CheckCircle className="w-5 h-5" />
                                <span className="text-sm font-bold">Perfect ATS Score Achieved!</span>
                            </div>
                        )}
                    </div>

                    {/* Template Selector Moved to Right Panel */}

                    <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-serif font-bold text-gray-900">Make it yours</h2>
                        <div className="flex items-center gap-4">
                            <button onClick={loadSampleData} className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-bold transition-colors">
                                <Wand2 className="w-4 h-4 mr-1" /> Load Sample
                            </button>

                        </div>
                    </div>

                    {/* Personal Info */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Full Name" name="name" value={resumeData.personal.name} onChange={handlePersonalChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                            <input type="text" placeholder="Job Title (Optional)" disabled className="w-full p-2 border border-gray-200 bg-gray-50 rounded cursor-not-allowed text-gray-400" />
                            <input type="email" placeholder="Email" name="email" value={resumeData.personal.email} onChange={handlePersonalChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                            <input type="text" placeholder="Phone" name="phone" value={resumeData.personal.phone} onChange={handlePersonalChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                            <input type="text" placeholder="Location" name="location" value={resumeData.personal.location} onChange={handlePersonalChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                        </div>
                    </section>

                    {/* Links */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Links</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="LinkedIn URL" name="linkedin" value={resumeData.links.linkedin} onChange={handleLinksChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                            <input type="text" placeholder="GitHub URL" name="github" value={resumeData.links.github} onChange={handleLinksChange} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                        </div>
                    </section>

                    {/* Summary */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Professional Summary</h3>
                        <textarea rows="4" placeholder="Briefly describe your professional background..." value={resumeData.summary} onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })} className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 outline-none transition" />
                    </section>

                    {/* Skills Section (New) */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-gray-800">Skills</h3>
                            <button
                                onClick={suggestSkills}
                                disabled={loadingSuggestions}
                                className="flex items-center text-sm bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full hover:bg-purple-100 transition disabled:opacity-50"
                            >
                                {loadingSuggestions ? 'Loading...' : <><Sparkles className="w-3 h-3 mr-1" /> Suggest Skills</>}
                            </button>
                        </div>

                        <div className="space-y-6">
                            <TagInput
                                label={`Technical Skills (${resumeData.skills.technical?.length || 0})`}
                                tags={resumeData.skills.technical || []}
                                onAdd={(tag) => handleAddSkill('technical', tag)}
                                onRemove={(tag) => handleRemoveSkill('technical', tag)}
                                placeholder="e.g. React, Python (Press Enter)"
                            />
                            <TagInput
                                label={`Soft Skills (${resumeData.skills.soft?.length || 0})`}
                                tags={resumeData.skills.soft || []}
                                onAdd={(tag) => handleAddSkill('soft', tag)}
                                onRemove={(tag) => handleRemoveSkill('soft', tag)}
                                placeholder="e.g. Leadership, Communication"
                            />
                            <TagInput
                                label={`Tools & Technologies (${resumeData.skills.tools?.length || 0})`}
                                tags={resumeData.skills.tools || []}
                                onAdd={(tag) => handleAddSkill('tools', tag)}
                                onRemove={(tag) => handleRemoveSkill('tools', tag)}
                                placeholder="e.g. VS Code, Git"
                            />
                        </div>
                    </section>

                    {/* Experience */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
                            <button onClick={() => addArrayItem('experience', { company: '', role: '', location: '', date: '', description: '' })} className="p-1 rounded-full hover:bg-gray-100 transition" title="Add Experience"><Plus className="w-5 h-5 text-gray-600" /></button>
                        </div>
                        <div className="space-y-6">
                            {resumeData.experience.map((exp, index) => (
                                <div key={index} className="relative p-4 border border-gray-200 rounded-md bg-gray-50">
                                    <button onClick={() => removeArrayItem('experience', index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                        <input type="text" placeholder="Company" value={exp.company} onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} className="p-2 border rounded" />
                                        <input type="text" placeholder="Role" value={exp.role} onChange={(e) => handleArrayChange('experience', index, 'role', e.target.value)} className="p-2 border rounded" />
                                        <input type="text" placeholder="Location" value={exp.location} onChange={(e) => handleArrayChange('experience', index, 'location', e.target.value)} className="p-2 border rounded" />
                                        <input type="text" placeholder="Date" value={exp.date} onChange={(e) => handleArrayChange('experience', index, 'date', e.target.value)} className="p-2 border rounded" />
                                    </div>
                                    <textarea placeholder="Description" rows="3" value={exp.description} onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} className="w-full p-2 border rounded" />
                                    {activeGuidance[`experience-${index}`]?.length > 0 && (
                                        <div className="mt-2 space-y-1">
                                            {activeGuidance[`experience-${index}`].map((g, i) => (
                                                <div key={i} className="flex items-center text-xs text-blue-600/80 bg-blue-50/50 p-1.5 rounded"><span className="mr-1">💡</span> {g.message}</div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Education</h3>
                            <button onClick={() => addArrayItem('education', { school: '', degree: '', date: '' })} className="p-1 rounded-full hover:bg-gray-100 transition"><Plus className="w-5 h-5 text-gray-600" /></button>
                        </div>
                        <div className="space-y-4">
                            {resumeData.education.map((edu, index) => (
                                <div key={index} className="relative p-4 border border-gray-200 rounded-md bg-gray-50">
                                    <button onClick={() => removeArrayItem('education', index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                                        <input type="text" placeholder="School / University" value={edu.school} onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)} className="p-2 border rounded" />
                                        <input type="text" placeholder="Date" value={edu.date} onChange={(e) => handleArrayChange('education', index, 'date', e.target.value)} className="p-2 border rounded" />
                                    </div>
                                    <input type="text" placeholder="Degree / Certificate" value={edu.degree} onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} className="w-full p-2 border rounded" />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects (New Accordion Style) */}
                    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
                            <button onClick={() => addArrayItem('projects', { name: '', link: '', github: '', date: '', description: '', techStack: [] })} className="p-1 rounded-full hover:bg-gray-100 transition" title="Add Project"><Plus className="w-5 h-5 text-gray-600" /></button>
                        </div>
                        <div className="space-y-4">
                            {resumeData.projects.map((proj, index) => (
                                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                                    <div
                                        className="flex justify-between items-center p-4 bg-white cursor-pointer hover:bg-gray-50 transition"
                                        onClick={() => setExpandedProject(expandedProject === index ? null : index)}
                                    >
                                        <span className="font-medium text-gray-900">{proj.name || 'New Project'}</span>
                                        <div className="flex items-center">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); removeArrayItem('projects', index); }}
                                                className="p-1 text-gray-400 hover:text-red-500 mr-2"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            {expandedProject === index ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                                        </div>
                                    </div>

                                    {/* Expanded Content */}
                                    {expandedProject === index && (
                                        <div className="p-4 border-t border-gray-200 space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <input type="text" placeholder="Project Name" value={proj.name} onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)} className="p-2 border rounded col-span-1" />
                                                <input type="text" placeholder="Date (e.g. 2023)" value={proj.date} onChange={(e) => handleArrayChange('projects', index, 'date', e.target.value)} className="p-2 border rounded col-span-1" />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div className="relative">
                                                    <ExternalLink className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                                    <input type="text" placeholder="Live Demo URL" value={proj.link} onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)} className="w-full pl-9 p-2 border rounded" />
                                                </div>
                                                <div className="relative">
                                                    <Github className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                                    <input type="text" placeholder="GitHub URL" value={proj.github} onChange={(e) => handleArrayChange('projects', index, 'github', e.target.value)} className="w-full pl-9 p-2 border rounded" />
                                                </div>
                                            </div>

                                            <div className="relative">
                                                <div className="flex justify-between items-center mb-1">
                                                    <label className="text-xs font-semibold text-gray-500">Description</label>
                                                    <span className={`text-xs ${proj.description?.length > 200 ? 'text-red-500' : 'text-gray-400'}`}>{proj.description?.length || 0}/200</span>
                                                </div>
                                                <textarea
                                                    placeholder="Describe the project..."
                                                    rows="3"
                                                    maxLength={200}
                                                    value={proj.description}
                                                    onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)}
                                                    className="w-full p-2 border rounded"
                                                />
                                                {activeGuidance[`projects-${index}`]?.length > 0 && (
                                                    <div className="mt-2 space-y-1">
                                                        {activeGuidance[`projects-${index}`].map((g, i) => (
                                                            <div key={i} className="flex items-center text-xs text-blue-600/80 bg-blue-50/50 p-1.5 rounded"><span className="mr-1">💡</span> {g.message}</div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <TagInput
                                                label="Tech Stack"
                                                tags={proj.techStack || []}
                                                onAdd={(tag) => handleProjectTechAdd(index, tag)}
                                                onRemove={(tag) => handleProjectTechRemove(index, tag)}
                                                placeholder="e.g. Next.js, Stripe"
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                </div>
            </div>

            {/* Right: Live Preview */}
            <div className="hidden lg:block w-1/2 h-full bg-gray-200 overflow-y-auto p-8 flex flex-col items-center">

                {/* Visual Customization Panel */}
                <div className="mb-8 w-full max-w-[210mm] space-y-6">
                    {/* Visual Customization Panel */}
                    <div className="mb-8 w-full max-w-[210mm] space-y-6">
                        <TemplateSelector
                            selectedTemplate={selectedTemplate}
                            onSelect={setSelectedTemplate}
                        />
                        <ColorPicker
                            selectedColor={selectedColor}
                            onSelect={setSelectedColor}
                            colors={COLORS}
                        />
                    </div>
                </div>

                <div className="origin-top scale-[0.65] xl:scale-[0.8] 2xl:scale-100 transition-transform shadow-2xl">
                    <ResumePreview data={resumeData} template={selectedTemplate} headerColor={selectedColor} />
                </div>
            </div>
        </div>

    );
};

export default Builder;
