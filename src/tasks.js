import fs from 'node:fs';

const FILE = new URL('../tasks.json', import.meta.url);

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return [];
  }
}
const save = (t) => fs.writeFileSync(FILE, JSON.stringify(t, null, 2));

export function addTask(text, due = null) {
  const tasks = load();
  const id = (tasks.at(-1)?.id ?? 0) + 1;
  tasks.push({ id, text, due, done: false });
  save(tasks);
  return `✅ تمت إضافة المهمة #${id}`;
}

export function listTasks() {
  const tasks = load();
  if (!tasks.length) return 'لا توجد مهام.';
  return tasks
    .map((t) => `${t.done ? '☑️' : '⬜'} #${t.id} ${t.text}${t.due ? ` (⏰ ${t.due})` : ''}`)
    .join('\n');
}

export function doneTask(id) {
  const tasks = load();
  const t = tasks.find((x) => x.id === Number(id));
  if (!t) return 'المهمة غير موجودة.';
  t.done = true;
  save(tasks);
  return `☑️ تم إنجاز المهمة #${id}`;
}

export function removeTask(id) {
  const tasks = load();
  const next = tasks.filter((x) => x.id !== Number(id));
  if (next.length === tasks.length) return 'المهمة غير موجودة.';
  save(next);
  return `🗑️ تم حذف المهمة #${id}`;
}
