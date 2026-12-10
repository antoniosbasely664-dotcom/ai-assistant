import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

// يحتاج: pkg install termux-api  + تطبيق Termux:API
export async function listen() {
  try {
    const { stdout } = await run('termux-speech-to-text', [], { timeout: 30000 });
    return stdout.trim();
  } catch {
    throw new Error('الأوامر الصوتية تحتاج Termux:API (pkg install termux-api).');
  }
}

export async function speak(text, lang = 'ar') {
  try {
    await run('termux-tts-speak', ['-l', lang, text.slice(0, 3000)]);
  } catch {
    /* الصوت اختياري */
  }
}
