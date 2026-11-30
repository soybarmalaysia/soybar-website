# Publishing soybar.com.my

Files: `index.html` (home page), `privacy.html` (privacy notice in English and Bahasa Malaysia), and the `assets` folder (logo, product photo, icons, styles). Keep the folder structure as it is.

## 1. GitHub (stores the files)
1. Sign in to github.com with hq@soybar.com.my.
2. New repository → name it `soybar-website` → Create.
3. Click "uploading an existing file" and drag in everything from this folder, including the `assets` folder → Commit.

## 2. Vercel (puts the site online)
1. Sign in to vercel.com with the same GitHub account.
2. Add New → Project → import `soybar-website`.
3. Framework preset: **Other**. Leave everything else as it is → Deploy.
4. Open the project → Settings → Domains → add `soybar.com.my`, then add `www.soybar.com.my`.
5. Vercel shows the DNS records it needs (usually one **A** record for `@` and one **CNAME** for `www`). Keep that page open.

## 3. Exabytes (points your domain to the site)
1. Exabytes client area → Domains → soybar.com.my → DNS Management.
2. Add the records Vercel showed you. If an A record for `@` or a `www` record already exists (for example a parking page), edit it to Vercel's value.
3. **Do not change or delete any MX records or Google TXT records.** Those keep your hq@soybar.com.my email working.
4. Back in Vercel, the domain turns valid within minutes to a few hours, and the padlock (https) is added automatically.

## 4. Meta (after the site is live)
Meta Business Suite → Settings → Brand safety → Domains → Add `soybar.com.my`. Either:
- add the TXT record Meta gives you in Exabytes DNS (same place as step 3), or
- paste Meta's meta tag into `index.html` on the line marked "Meta (Facebook) domain verification", then upload the file to GitHub again. Vercel updates the site by itself.
