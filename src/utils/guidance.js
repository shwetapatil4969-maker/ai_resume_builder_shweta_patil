export const ACTION_VERBS = [
    "Built", "Developed", "Designed", "Implemented", "Led", "Improved", "Created",
    "Optimized", "Automated", "Managed", "Orchestrated", "Engineered", "Launched",
    "Spearheaded", "Directed", "Established", "Formulated", "Initiated", "Conceptualized",
    "Delivered", "Coordinated", "Administered", "Analyzed", "Calculated", "Forecasted",
    "Audited", "Budgeted", "Marketed", "Generated", "Persuaded", "Negotiated",
    "Drafted", "Edited", "Authored", "Briefed", "Collaborated", "Mentored", "Trained"
];

export const analyzeBulletPoint = (text) => {
    const suggestions = [];
    if (!text || text.trim().length === 0) return suggestions;

    // 1. Check for Action Verb
    const firstWord = text.trim().split(' ')[0];
    const isActionVerb = ACTION_VERBS.some(verb =>
        firstWord.toLowerCase() === verb.toLowerCase()
    );

    if (!isActionVerb) {
        suggestions.push({
            type: 'verb',
            message: "Start with a strong action verb (e.g., Built, Led, Optimized)."
        });
    }

    // 2. Check for Measurable Impact (Numbers)
    // Matches: digits, %, $, k/M/B suffixes logic (simplified to checking for digits or %/$ chars)
    // Regex matches: 123, 10%, $500, 5k
    const hasNumbers = /[\d%$]/.test(text);

    if (!hasNumbers) {
        suggestions.push({
            type: 'impact',
            message: "Add measurable impact (numbers, %, $)."
        });
    }

    return suggestions;
};
