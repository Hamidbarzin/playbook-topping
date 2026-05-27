# Topping HQ — Playbook

مرکز فرمان و Playbook عملیاتی **Topping Courier** (متد NAS™).

## لینک‌های زنده

| سرویس | آدرس |
|--------|------|
| **GitHub Pages** | https://hamidbarzin.github.io/playbook-topping/ |
| **تیم مارکتینگ** | https://hamidbarzin.github.io/playbook-topping/strategic-marketing |
| **Vercel** | https://topping-hq-playbook.vercel.app |

## فعال‌سازی GitHub Pages (یک‌بار)

اگر سایت 404 می‌دهد:

1. برو [Settings → Pages](https://github.com/Hamidbarzin/playbook-topping/settings/pages)
2. **Build and deployment** → Source: **Deploy from a branch**
3. Branch: **gh-pages** · Folder: **/ (root)**
4. Save — بعد از ۱–۲ دقیقه سایت بالا می‌آید

(اولین push شاخه `gh-pages` را با GitHub Action می‌سازد — در Actions چک کن سبز باشد.)

## برای تیم

1. باز کن: **strategic-marketing** (مارکتینگ)
2. یا **خانه** برای کل ۵۳ سند Playbook
3. از فهرست سمت راست بین بخش‌ها جابه‌جا شو

## آپدیت

```bash
git add .
git commit -m "update playbook"
git push
```

بعد از push، GitHub Pages خودکار آپدیت می‌شود (۱–۲ دقیقه).

## ساختار

- `index.html` — داشبورد HQ
- `strategic-marketing.html` — هاب تیم مارکتینگ
- `docs/` — Playbookها (core, roadmap, ops, sales, legal)
- `manifest.json` — فهرست اسناد
