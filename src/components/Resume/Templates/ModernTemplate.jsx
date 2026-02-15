const ModernTemplate = ({ data, headerColor }) => {
    return (
        <div className="font-sans text-gray-900">
            {/* Header */}
            <header className="mb-8 pb-4">
                <h1 className="text-4xl font-extrabold mb-1 tracking-tight" style={{ color: headerColor }}>
                    {data.personal?.name || 'Your Name'}
                </h1>
                <p className="text-lg text-gray-600 font-medium mb-3">
                    {/* If title existed, it would go here. For now, name only as per model. */}
                </p>
                <div className="text-sm flex flex-wrap gap-x-4 gap-y-1 text-gray-500 font-medium">
                    {data.personal?.email && <span>{data.personal.email}</span>}
                    {data.personal?.phone && <span>{data.personal.phone}</span>}
                    {data.personal?.location && <span>{data.personal.location}</span>}
                    {data.links?.linkedin && <span>{data.links.linkedin}</span>}
                    {data.links?.github && <span>{data.links.github}</span>}
                </div>
            </header>

            {/* Summary */}
            {data.summary && (
                <section className="mb-8">
                    <h2 className="text-xs font-bold uppercase text-gray-500 mb-2 tracking-wider">
                        About
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-800">
                        {data.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <span className="w-8 h-1 mr-3" style={{ backgroundColor: headerColor }}></span>
                        Experience
                    </h3>
                    <div className="space-y-6">
                        {data.experience.map((exp, i) => (
                            <div key={i} className="pl-4 border-l-2 border-gray-200">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-gray-800">{exp.role}</h4>
                                    <span className="text-sm font-medium text-gray-500">{exp.date}</span>
                                </div>
                                <div className="text-sm text-gray-600 mb-2">{exp.company} | {exp.location}</div>
                                <p className="text-sm text-gray-700">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Projects */}
            {data.projects?.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <span className="w-8 h-1 bg-gray-900 mr-3"></span>
                        Projects
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {data.projects.map((proj, i) => (
                            <div key={i} className="bg-gray-50 p-4 rounded border border-gray-100">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-gray-800">{proj.name}</h4>
                                    <span className="text-xs bg-gray-200 px-2 py-0.5 rounded text-gray-600">{proj.date}</span>
                                </div>
                                <p className="text-sm text-gray-700 mb-2">{proj.description}</p>

                                <div className="flex flex-wrap gap-y-2 justify-between items-center">
                                    {proj.techStack && proj.techStack.length > 0 && (
                                        <div className="flex flex-wrap gap-1">
                                            {proj.techStack.map(t => (
                                                <span key={t} className="text-[10px] uppercase font-bold text-gray-500 bg-white border border-gray-200 px-1.5 py-0.5 rounded">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex gap-3">
                                        {proj.link && <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-medium hover:underline">Live Demo</a>}
                                        {proj.github && <a href={`https://${proj.github}`} target="_blank" rel="noreferrer" className="text-xs text-gray-600 font-medium hover:underline">GitHub</a>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills */}
            {(data.skills?.technical?.length > 0 || data.skills?.soft?.length > 0 || (typeof data.skills === 'string' && data.skills)) && (
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <span className="w-8 h-1 bg-gray-900 mr-3"></span>
                        Skills
                    </h3>
                    {typeof data.skills === 'string' ? (
                        <p className="text-sm text-gray-700">{data.skills}</p>
                    ) : (
                        <div className="space-y-3">
                            {data.skills.technical?.length > 0 && (
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Technical</span>
                                    <div className="flex flex-wrap gap-2">
                                        {data.skills.technical.map(s => (
                                            <span key={s} className="text-white px-2 py-1 rounded text-xs font-medium" style={{ backgroundColor: headerColor }}>{s}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {data.skills.tools?.length > 0 && (
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Tools</span>
                                    <div className="flex flex-wrap gap-2">
                                        {data.skills.tools.map(s => (
                                            <span key={s} className="bg-gray-100 text-gray-700 border border-gray-200 px-2 py-1 rounded text-xs font-medium">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Education & Skills Grid */}
            <div className="grid grid-cols-2 gap-8">
                {/* Education */}
                {data.education?.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase text-gray-500 mb-4 tracking-wider">
                            Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu, index) => (
                                <div key={index}>
                                    <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                    <div className="text-sm text-gray-700">{edu.degree}</div>
                                    <div className="text-xs text-gray-500 mt-1">{edu.date}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills (Removed duplicate, already rendered above) */}
            </div>
        </div>
    );
};

export default ModernTemplate;
