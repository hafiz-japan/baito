# বাইতো সময় হিসাব — Creator by Mohammad Hafiz

জাপানে বাইতো করা ছাত্রদের জন্য শিফটের সময় হিসাবের অ্যাপ।
সাধারণ সময়ে সপ্তাহে 28 ঘণ্টা, স্কুল বন্ধের সময়ে 40 ঘণ্টার সীমা — পেরিয়ে গেলে OVER সতর্কবার্তা।
সব জবের ঘণ্টা মিলিয়ে হিসাব হয়। প্রত্যেকের ডেটা তার নিজের ফোন/ব্রাউজারেই থাকে।
খোলা মাসের শিটটা "PDF সেভ করো" বোতাম দিয়ে PDF ফাইল হিসেবেও সেভ করা যায়
(প্রিন্টের স্ক্রিনে Destination হিসেবে "Save as PDF" বেছে নিতে হয়)।

## ফোনে ইনস্টল

- **Android:** লিংকটা Chrome-এ খুলে "অ্যাপ ইনস্টল করো" বোতামে চাপ দাও।
- **iPhone:** লিংকটা Safari-তে খুলে Share → Add to Home Screen → Add।

Play Store / App Store লাগবে না। ইনস্টলের পর অফলাইনেও চলবে।

## GitHub Pages-এ প্রকাশ (মালিকের জন্য)

1. GitHub-এ নতুন repository বানাও, যেমন `baito`
2. এই ফোল্ডারের সব ফাইল (`index.html`, `styles.css`, `app.js`,
   `manifest.webmanifest`, `sw.js`, `icons/`) repository-র মূল জায়গায় আপলোড করো
3. Repository → Settings → Pages → Branch: `main`, Folder: `/ (root)` → Save
4. কিছুক্ষণ পর লিংক চালু হবে: `https://<তোমার-username>.github.io/baito/`

সব পাথ relative, তাই subpath-এ (`/baito/`) ঠিকমতো চলে।
পরে নিজের ডোমেইন নিলে একই ফাইলেই চলবে, শুধু DNS সেটিং বদলাতে হবে।
