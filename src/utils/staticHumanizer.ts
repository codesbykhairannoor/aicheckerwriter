const replacements = [
  // Transisi Klise (AI suka pakai ini)
  { pattern: /\b(in conclusion,?)\b/gi, replacements: ['to wrap up,', 'anyway,', 'so basically,', 'all in all,'] },
  { pattern: /\b(it is important to note that)\b/gi, replacements: ['keep in mind that', 'remember that', 'also,', 'worth mentioning:'] },
  { pattern: /\b(moreover,?)\b/gi, replacements: ['plus,', 'besides,', 'also,'] },
  { pattern: /\b(furthermore,?)\b/gi, replacements: ['and,', 'what\'s more,', 'on top of that,'] },
  { pattern: /\b(additionally,?)\b/gi, replacements: ['also,', 'plus,', 'another thing is'] },
  
  // Kosakata Khas ChatGPT (The "ChatGPT Vocabulary")
  { pattern: /\b(delve into)\b/gi, replacements: ['look into', 'explore', 'check out', 'dive into'] },
  { pattern: /\b(foster)\b/gi, replacements: ['encourage', 'build', 'grow', 'support'] },
  { pattern: /\b(testament to)\b/gi, replacements: ['proof of', 'showing', 'evidence of'] },
  { pattern: /\b(a tapestry of)\b/gi, replacements: ['a mix of', 'a combination of', 'a blend of'] },
  { pattern: /\b(seamlessly)\b/gi, replacements: ['smoothly', 'easily', 'effortlessly'] },
  { pattern: /\b(robust)\b/gi, replacements: ['strong', 'solid', 'reliable'] },
  { pattern: /\b(crucial)\b/gi, replacements: ['super important', 'key', 'essential'] },
  { pattern: /\b(vital)\b/gi, replacements: ['important', 'needed', 'critical'] },
  { pattern: /\b(underscore)\b/gi, replacements: ['highlight', 'show', 'emphasize'] },
  { pattern: /\b(leverage)\b/gi, replacements: ['use', 'make use of', 'take advantage of'] },
  { pattern: /\b(pivotal)\b/gi, replacements: ['key', 'major', 'important'] },
  { pattern: /\b(multifaceted)\b/gi, replacements: ['complex', 'varied', 'many-sided'] },
  { pattern: /\b(intricate)\b/gi, replacements: ['detailed', 'complex', 'tricky'] },
  { pattern: /\b(paradigm shift)\b/gi, replacements: ['huge change', 'new approach'] },
  { pattern: /\b(navigate)\b/gi, replacements: ['figure out', 'handle', 'deal with'] },
  { pattern: /\b(dynamic landscape)\b/gi, replacements: ['changing world', 'current situation'] },
  { pattern: /\b(embark on a journey)\b/gi, replacements: ['start', 'begin'] },
  { pattern: /\b(in today's digital age)\b/gi, replacements: ['nowadays', 'today', 'in the modern world'] },
  { pattern: /\b(realm)\b/gi, replacements: ['world', 'field', 'area'] },
  { pattern: /\b(transformative)\b/gi, replacements: ['game-changing', 'life-changing', 'major'] },
];

function getRandomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function humanizeText(text: string): string {
  let result = text;
  
  // Replace AI buzzwords
  for (const rule of replacements) {
    result = result.replace(rule.pattern, () => getRandomItem(rule.replacements));
  }
  
  // Simple burstiness simulation: vary punctuation
  // E.g., convert some "...and..." to "... And..."
  result = result.replace(/, and /g, () => Math.random() > 0.5 ? '. And ' : ', and ');
  
  return result;
}
