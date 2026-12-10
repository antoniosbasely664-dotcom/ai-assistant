import 'dotenv/config';
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { ask, search, SYSTEMS } from './src/ai.js';
import { weather } from './src/weather.js';
import { addTask, listTasks, doneTask, removeTask } from './src/tasks.js';
import { calc } from './src/calc.js';
import { analyzeImage } from './src/image.js';
import { listen, speak } from './src/voice.js';

const HELP = `
الأوامر:
  /mode chat|study|code   تغيير وضع المساعد
  /search <سؤال>          بحث على الإنترنت
  /weather <مدينة>        الطقس
  /tr <لغة> <نص>          ترجمة (مثال: /tr English مرحبا)
  /task add <نص>          إضافة مهمة
  /task list|done <id>|rm <id>
  /image <مسار> [سؤال]    تحليل صورة
  /calc <عملية أو معادلة>  الحاسبة
  /voice                  تكلم والمساعد يرد
  /speak on|off           الرد الصوتي
  /help  /exit
أي نص بدون / يذهب للوضع الحالي.
`;

const rl = readline.createInterface({ input: stdin, output: stdout });
let mode = 'chat';
let speaking = false;
let history = [];

async function reply(text) {
  console.log('\n' + text + '\n');
  if (speaking) await speak(text);
}

async function chat(text) {
  history.push({ role: 'user', content: text });
  history = history.slice(-20);
  const answer = await ask({ system: SYSTEMS[mode], messages: history });
  history.push({ role: 'assistant', content: answer });
  await reply(answer);
}

async function handle(line) {
  if (!line.startsWith('/')) return chat(line);
  const [cmd, ...rest] = line.slice(1).split(' ');
  const arg = rest.join(' ').trim();

  switch (cmd) {
    case 'help': return console.log(HELP);
    case 'exit': rl.close(); process.exit(0);
    case 'mode':
      if (!['chat', 'study', 'code'].includes(arg)) return console.log('الأوضاع: chat, study, code');
      mode = arg; history = [];
      return console.log(`الوضع الآن: ${mode}`);
    case 'search': return reply(await search(arg));
    case 'weather': return reply(await weather(arg));
    case 'tr': {
      const [lang, ...t] = arg.split(' ');
      return reply(
        await ask({ system: SYSTEMS.translate, messages: [{ role: 'user', content: `Translate to ${lang}:\n${t.join(' ')}` }] })
      );
    }
    case 'task': {
      const [sub, ...r] = arg.split(' ');
      const val = r.join(' ');
      if (sub === 'add') return reply(addTask(val));
      if (sub === 'list') return reply(listTasks());
      if (sub === 'done') return reply(doneTask(val));
      if (sub === 'rm') return reply(removeTask(val));
      return console.log('استخدم: /task add|list|done|rm');
    }
    case 'image': {
      const [file, ...q] = arg.split(' ');
      return reply(await analyzeImage(file, q.join(' ') || undefined));
    }
    case 'calc': return reply(await calc(arg));
    case 'voice': {
      console.log('🎙️ تكلم الآن...');
      const heard = await listen();
      if (!heard) return console.log('ما سمعت شيء.');
      console.log(`سمعت: ${heard}`);
      const prev = speaking; speaking = true;
      await chat(heard);
      speaking = prev;
      return;
    }
    case 'speak': speaking = arg === 'on'; return console.log(`الرد الصوتي: ${speaking ? 'شغال' : 'مقفول'}`);
    default: return console.log('أمر غير معروف. اكتب /help');
  }
}

console.log('🤖 المساعد الذكي جاهز. اكتب /help');
while (true) {
  const line = (await rl.question('> ')).trim();
  if (!line) continue;
  try {
    await handle(line);
  } catch (e) {
    console.log('⚠️ ' + e.message);
  }
}
