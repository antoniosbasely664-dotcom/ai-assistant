import { evaluate } from 'mathjs';
import { ask, SYSTEMS } from './ai.js';

export async function calc(expr) {
  const hasVariable = /[a-zA-Z]/.test(expr.replace(/sin|cos|tan|sqrt|log|ln|abs|pi|e\b/g, '')) || expr.includes('=');
  if (!hasVariable) {
    try {
      return `🔢 ${evaluate(expr)}`;
    } catch {
      /* fall through to AI */
    }
  }
  return ask({ system: SYSTEMS.calc, messages: [{ role: 'user', content: expr }] });
}
