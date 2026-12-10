# 🤖 AI Assistant

مساعد ذكي بالأوامر النصية (Node.js) فيه: محادثة، مساعد دراسي، أوامر صوتية، بحث، طقس، ترجمة، مساعد برمجة، تنظيم مهام، تحليل صور، وحاسبة ذكية.

## التشغيل

```bash
git clone https://github.com/USERNAME/ai-assistant.git
cd ai-assistant
npm install
cp .env.example .env   # ضع مفتاح ANTHROPIC_API_KEY
npm start
```

### على Termux
```bash
pkg install nodejs git termux-api
```
للأوامر الصوتية ثبّت أيضًا تطبيق **Termux:API**.

## الأوامر
| الأمر | الوظيفة |
|---|---|
| `/mode chat\|study\|code` | المساعد الذكي / الدراسي / البرمجة |
| `/search <سؤال>` | بحث على الإنترنت |
| `/weather <مدينة>` | الطقس |
| `/tr <لغة> <نص>` | ترجمة |
| `/task add\|list\|done\|rm` | المهام |
| `/image <مسار> [سؤال]` | تحليل صورة |
| `/calc <عملية>` | الحاسبة |
| `/voice` | تكلم والمساعد يرد بصوت |
| `/speak on\|off` | الرد الصوتي |

## ملاحظات
- البحث يحتاج أن تكون أداة البحث مفعّلة في حسابك على Anthropic.
- الطقس عن طريق Open-Meteo (مجاني بدون مفتاح).
- لا ترفع ملف `.env` على GitHub (موجود في `.gitignore`).

MIT License
