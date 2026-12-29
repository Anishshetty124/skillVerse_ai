const recognizedAcronyms = new Set([
  'adbms', 'api', 'aws', 'cn', 'css', 'dbms', 'dns', 'dsa', 'git',
  'gcp', 'html', 'http', 'https', 'ml', 'oop', 'os', 'qa', 'sql',
  'ssh', 'tcp', 'udp', 'ui', 'ux',
]);

export const validateRoadmapSkill = (value) => {
  const cleaned = value.trim();

  if (cleaned.length < 2 || cleaned.length > 80) return null;
  if (!/[a-zA-Z]/.test(cleaned)) return null;
  if (!/^[a-zA-Z0-9\s\-+.#]+$/.test(cleaned)) return null;
  if (/^([a-zA-Z])\1{3,}$/.test(cleaned)) return null;

  const lower = cleaned.toLowerCase();
  const keyboardPatterns = ['qwerty', 'asdfgh', 'zxcvbn', 'qwer', 'asdf', 'zxcv'];
  if (keyboardPatterns.some((pattern) => lower.includes(pattern))) return null;

  const vowels = cleaned.match(/[aeiouAEIOU]/g)?.length || 0;
  const consonants = cleaned.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g)?.length || 0;
  const totalLetters = vowels + consonants;
  if (totalLetters > 0 && !recognizedAcronyms.has(lower)) {
    const vowelRatio = vowels / totalLetters;
    if (vowelRatio < 0.15 || vowelRatio > 0.85) return null;
  }

  return cleaned;
};
