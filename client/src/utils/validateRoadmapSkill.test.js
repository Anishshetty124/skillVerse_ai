import { describe, expect, it } from 'vitest';
import { validateRoadmapSkill } from './validateRoadmapSkill';

describe('validateRoadmapSkill', () => {
  it.each(['adbms', 'dbms', 'os', 'cn', 'oop'])('accepts the CS subject %s', (skill) => {
    expect(validateRoadmapSkill(skill)).toBe(skill);
  });

  it.each(['asdfgh', 'xxxx', 'zvptk'])('rejects gibberish %s', (skill) => {
    expect(validateRoadmapSkill(skill)).toBeNull();
  });
});
