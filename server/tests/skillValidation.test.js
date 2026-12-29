import { describe, expect, it } from 'vitest';
import { isValidRoadmapSkillFormat } from '../utils/validateRoadmapSkill.js';

describe('isValidRoadmapSkillFormat', () => {
    it.each(['adbms', 'dbms', 'os', 'cn', 'oop'])('accepts the CS subject %s', (skill) => {
        expect(isValidRoadmapSkillFormat(skill)).toBe(true);
    });

    it.each(['asdfgh', 'xxxx', 'zvptk'])('rejects gibberish %s', (skill) => {
        expect(isValidRoadmapSkillFormat(skill)).toBe(false);
    });
});
