const API = 'https://api.anthropic.com/v1/messages';

export const SYSTEMS = {
  chat: 'أنت مساعد ذكي ودود. رد بنفس لغة المستخدم وبشكل مختصر وواضح.',
  study:
    'أنت مدرس صبور. اشرح الدرس ببساطة، وحل المسائل خطوة بخطوة مع توضيح سبب كل خطوة، وفي الآخر اكتب الناتج النهائي. رد بنفس لغة المستخدم.',
  code:
    'أنت مبرمج خبير. اكتب كودًا نظيفًا، اشرحه باختصار، وإذا أُعطيت كودًا به خطأ فحدد الخطأ وأصلحه. رد بنفس لغة المستخدم.',
  translate:
    'You are a translator. Translate the text to the requested language. Output only the translation.',
  image: 'حلل الصورة بدقة وأجب عن سؤال المستخدم. رد بنفس لغة المستخدم.',
  calc: 'حل المسألة الرياضية خطوة بخطوة ثم اذكر الناتج النهائي. رد بنفس لغة المستخدم.'
};

export async function ask({ system, messages, tools, maxTokens = 1500 }) {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY غير موجود. ضعه في ملف .env');
  }
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: process.env.MODEL || 'claude-sonnet-5-5',
      max_tokens: maxTokens,
      system,
      messages,
      ...(tools ? { tools } : {})
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || res.statusText);
  return data.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();
}

export function search(query) {
  return ask({
    system: 'ابحث في الإنترنت وقدم إجابة مختصرة ودقيقة مع ذكر المصادر. رد بنفس لغة المستخدم.',
    messages: [{ role: 'user', content: query }],
    tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 3 }],
    maxTokens: 2000
  });
}
