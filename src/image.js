import fs from 'node:fs';
import path from 'node:path';
import { ask, SYSTEMS } from './ai.js';

const TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp' };

export async function analyzeImage(file, question = 'صف هذه الصورة بالتفصيل.') {
  const media_type = TYPES[path.extname(file).toLowerCase()];
  if (!media_type) return 'صيغة الصورة غير مدعومة (jpg, png, gif, webp).';
  if (!fs.existsSync(file)) return 'ملف الصورة غير موجود.';
  const data = fs.readFileSync(file).toString('base64');
  return ask({
    system: SYSTEMS.image,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type, data } },
          { type: 'text', text: question }
        ]
      }
    ]
  });
}
