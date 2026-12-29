const recognizedAcronyms = new Set([
    'adbms', 'api', 'aws', 'cn', 'css', 'dbms', 'dns', 'dsa', 'git',
    'gcp', 'html', 'http', 'https', 'ml', 'oop', 'os', 'qa', 'sql',
    'ssh', 'tcp', 'udp', 'ui', 'ux',
]);

export const isValidRoadmapSkillFormat = (skill) => {
    const cleanedSkill = skill.trim();
    if (cleanedSkill.length < 2 || cleanedSkill.length > 80) return false;

    const hasRepeatedChars = /^([a-zA-Z])\1{3,}$/.test(cleanedSkill);
    const lower = cleanedSkill.toLowerCase();
    const keyboardPatterns = ['qwerty', 'asdfgh', 'zxcvbn', 'qwer', 'asdf', 'zxcv'];
    const isKeyboardMashing = keyboardPatterns.some((pattern) => lower.includes(pattern));
    const vowels = cleanedSkill.match(/[aeiou]/gi)?.length || 0;
    const consonants = cleanedSkill.match(/[bcdfghjklmnpqrstvwxyz]/gi)?.length || 0;
    const totalLetters = vowels + consonants;
    const vowelRatio = totalLetters > 0 ? vowels / totalLetters : 0;
    const isWeirdRatio = !recognizedAcronyms.has(cleanedSkill.toLowerCase())
        && (vowelRatio < 0.15 || vowelRatio > 0.85);

    return !hasRepeatedChars && !isKeyboardMashing && !isWeirdRatio;
};
