const MinimalTemplate = ({ data, headerColor }) => {
    return (
        <div className="font-sans text-gray-800 leading-relaxed">
            {/* Header - Left Aligned, Very Simple */}
            <header className="mb-12">
                <h1 className="text-2xl font-normal lowercase tracking-tight mb-2" style={{ color: headerColor }}>
                    {data.personal?.name || 'your name'}
                </h1>
                <div className="text-sm font-light text-gray-500 flex flex-col gap-1">
                    {data.personal?.email && <span>{data.personal.email}</span>}
                    {data.personal?.phone && <span>{data.personal.phone}</span>}
                    {data.personal?.location && <span>{data.personal.location}</span>}
                </div>
            </header>

            {/* Content - Single Column, lots of spacing */}

            {data.summary && (
                <section className="mb-10">
                    <p className="text-sm font-light leading-7 text-gray-600 max-w-prose">
                        {data.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <div className="mb-8 pl-4 border-l-2 border-gray-100">
                    <h3 className="uppercase tracking-wide text-xs font-bold mb-4" style={{ color: headerColor }}>Experience</h3>
                    <div className="space-y-6">
                        {data.experience.map((exp, i) => (
                            <div key={i}>
                                <h4 className="font-medium text-gray-900">{exp.role}</h4>
                                <div className="text-sm text-gray-500 mb-2">{exp.company} • {exp.date}</div>
                                <p className="text-sm text-gray-600 leading-relaxed max-w-prose">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Projects */}
            {data.projects?.length > 0 && (
                <div className="mb-8 pl-4 border-l-2 border-gray-100">
                    <h3 className="uppercase tracking-wide text-xs font-bold mb-4" style={{ color: headerColor }}>Projects</h3>
                    <div className="space-y-6">
                        {data.projects.map((proj, i) => (
                            <div key={i}>
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-medium text-gray-900">{proj.name}</h4>
                                    {proj.link && <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-xs border border-gray-200 px-1.5 rounded text-gray-500 hover:text-gray-900">Demo</a>}
                                    {proj.github && <a href={`https://${proj.github}`} target="_blank" rel="noreferrer" className="text-xs border border-gray-200 px-1.5 rounded text-gray-500 hover:text-gray-900">Code</a>}
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed mb-2">{proj.description}</p>
                                {proj.techStack && proj.techStack.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {proj.techStack.map((tag, t) => (
                                            <span key={t} className="text-[10px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded">{tag}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills */}
            {(data.skills?.technical?.length > 0 || data.skills?.soft?.length > 0 || (typeof data.skills === 'string' && data.skills)) && (
                <div className="pl-4 border-l-2 border-gray-100">
                    <h3 className="uppercase tracking-wide text-xs font-bold mb-4" style={{ color: headerColor }}>Skills</h3>
                    <div className="text-sm text-gray-800 space-y-3">
                        {typeof data.skills === 'string' ? (
                            <p>{data.skills}</p>
                        ) : (
                            <>
                                {data.skills.technical?.length > 0 && (
                                    <div>
                                        <span className="block text-xs text-gray-400 mb-1">Technical</span>
                                        <div className="flex flex-wrap gap-2">
                                            {data.skills.technical.map(s => <span key={s} className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-700">{s}</span>)}
                                        </div>
                                    </div>
                                )}
                                {data.skills.tools?.length > 0 && (
                                    <div>
                                        <span className="block text-xs text-gray-400 mb-1">Tools</span>
                                        <div className="flex flex-wrap gap-2">
                                            {data.skills.tools.map(s => <span key={s} className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-700">{s}</span>)}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 gap-8">
                {/* Education */}
                {data.education?.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest mb-6" style={{ color: headerColor }}>
                            Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu, index) => (
                                <div key={index}>
                                    <h3 className="font-medium text-gray-900">{edu.school}</h3>
                                    <div className="text-sm font-light text-gray-500">{edu.degree}</div>
                                    <div className="text-xs text-gray-400 mt-1">{edu.date}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills (Rendered in main column) */}
            </div>
        </div>
    );
};

export default MinimalTemplate;
