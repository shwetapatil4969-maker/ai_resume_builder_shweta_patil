export const calculateATSScore = (data) => {
    let score = 0;
    const suggestions = [];

    // 1. Name (+10)
    if (data.personal?.name?.trim()) {
        score += 10;
    } else {
        suggestions.push("Add your full name (+10)");
    }

    // 2. Email (+10)
    if (data.personal?.email?.trim()) {
        score += 10;
    } else {
        suggestions.push("Add your email address (+10)");
    }

    // 3. Summary > 50 chars (+10)
    if (data.summary?.trim().length > 50) {
        score += 10;
    } else {
        suggestions.push("Add a professional summary (>50 chars) (+10)");
    }

    // 4. Experience with bullets (+15)
    const hasExperience = data.experience?.length > 0 && data.experience.some(exp => exp.description?.trim().length > 20);
    if (hasExperience) {
        score += 15;
    } else {
        suggestions.push("Add work experience with bullet points (+15)");
    }

    // 5. Education (+10)
    if (data.education?.length > 0) {
        score += 10;
    } else {
        suggestions.push("Add your education details (+10)");
    }

    // 6. At least 5 skills (+10)
    let skillCount = 0;
    if (data.skills) {
        if (typeof data.skills === 'string') {
            skillCount = data.skills.split(',').filter(s => s.trim()).length;
        } else {
            skillCount = (data.skills.technical?.length || 0) +
                (data.skills.soft?.length || 0) +
                (data.skills.tools?.length || 0);
        }
    }
    if (skillCount >= 5) {
        score += 10;
    } else {
        suggestions.push("Add at least 5 skills (+10)");
    }

    // 7. At least 1 project (+10)
    if (data.projects?.length > 0) {
        score += 10;
    } else {
        suggestions.push("Add at least one project (+10)");
    }

    // 8. Phone (+5)
    if (data.personal?.phone?.trim()) {
        score += 5;
    } else {
        suggestions.push("Add your phone number (+5)");
    }

    // 9. LinkedIn (+5)
    if (data.links?.linkedin?.trim()) {
        score += 5;
    } else {
        suggestions.push("Add your LinkedIn profile (+5)");
    }

    // 10. GitHub (+5)
    if (data.links?.github?.trim()) {
        score += 5;
    } else {
        suggestions.push("Add your GitHub profile (+5)");
    }

    // 11. Summary contains action verbs (+10)
    const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'managed', 'created', 'implemented', 'optimized', 'scaled'];
    const summaryLower = (data.summary || '').toLowerCase();
    const hasActionVerbs = actionVerbs.some(verb => summaryLower.includes(verb));
    if (hasActionVerbs) {
        score += 10;
    } else {
        suggestions.push("Use action verbs in your summary (built, led, designed, etc.) (+10)");
    }

    return {
        score: Math.min(score, 100),
        suggestions: suggestions
    };
};
