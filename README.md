# 🌟 مديرة الأعمال الذكية — دليل النشر

## هيكل المشروع
```
sbm-pwa/
├── public/
│   ├── icons/          ← أيقونات PWA (جميع الأحجام)
│   ├── apple-touch-icon.png
│   └── favicon.png
├── src/
│   ├── App.jsx         ← التطبيق الكامل
│   └── main.jsx        ← نقطة الدخول
├── index.html
├── vite.config.js
├── package.json
└── vercel.json
```

---

## 🚀 المرحلة 1: النشر على Vercel (اليوم)

### الخطوات بالترتيب:

#### 1. تثبيت Node.js
- حمّل من: https://nodejs.org (النسخة LTS)
- تحقق: `node --version` يجب أن يظهر v18+

#### 2. تثبيت Git
- حمّل من: https://git-scm.com
- أنشئ حساباً على: https://github.com

#### 3. رفع الكود على GitHub
```bash
# في مجلد المشروع
git init
git add .
git commit -m "🌟 Smart Business Manager - Initial release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-business-manager.git
git push -u origin main
```

#### 4. النشر على Vercel
```bash
# تثبيت Vercel CLI
npm install -g vercel

# تسجيل دخول
vercel login

# نشر المشروع
vercel --prod
```

**أو بدون CLI:**
1. اذهب إلى https://vercel.com
2. سجّل دخول بحساب GitHub
3. اضغط "New Project"
4. اختر مستودع `smart-business-manager`
5. اضغط "Deploy" — انتهى! ✅

#### 5. الرابط النهائي
```
https://smart-business-manager.vercel.app
```
(أو اسم مخصص تختاره)

---

## 📱 تثبيت التطبيق على الهاتف

### على iPhone (iOS):
1. افتح Safari (ليس Chrome!)
2. اذهب للرابط
3. اضغط زر المشاركة ↑
4. اختر "إضافة إلى الشاشة الرئيسية"
5. سيظهر كتطبيق مستقل ✅

### على Android:
1. افتح Chrome
2. اذهب للرابط
3. ستظهر رسالة "تثبيت التطبيق" تلقائياً
4. أو: القائمة ⋮ → "إضافة إلى الشاشة الرئيسية"

---

## 🌐 إضافة دومين مخصص (اختياري)

### خيار 1: شراء دومين عربي
- من: GoDaddy أو Namecheap أو نطاقات.السعودية
- مثال: `mderaty.com` أو `smart-biz-manager.com`
- السعر: 50-150 ريال/سنة

### خيار 2: ربط الدومين بـ Vercel
1. في لوحة Vercel: Settings → Domains
2. أدخل اسم الدومين
3. اتبع تعليمات DNS

---

## ⚙️ إعداد متغيرات البيئة (مستقبلاً)

لو أضفت قاعدة بيانات أو API Keys خاصة:
```bash
# في Vercel Dashboard → Settings → Environment Variables
VITE_API_URL=https://api.yourbackend.com
VITE_ANTHROPIC_KEY=sk-ant-...  # ⚠️ للخادم فقط، لا للعميل
```

---

## 📊 متابعة الأداء

### Google Analytics (مجاني):
1. أنشئ حساباً على https://analytics.google.com
2. احصل على Tracking ID: `G-XXXXXXXXXX`
3. أضف في `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

### Vercel Analytics (مدمج):
- في لوحة Vercel → Analytics → Enable
- يعطيك: زوار، صفحات، أجهزة، مناطق جغرافية

---

## 🔄 المرحلة 2: Capacitor (شهر 2-3)

```bash
# بعد نجاح الـ PWA، أضف Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android

npx cap init "مديرة الأعمال الذكية" "com.sifc.sbm"
npm run build
npx cap add ios
npx cap add android
npx cap sync

# فتح في Xcode (Mac فقط للـ iOS)
npx cap open ios

# فتح في Android Studio
npx cap open android
```

**متطلبات نشر App Store:**
- Mac مع Xcode 15+
- حساب Apple Developer: 499 ريال/سنة
- مراجعة Apple: 1-7 أيام

**متطلبات نشر Google Play:**
- Android Studio
- حساب Google Play Console: 100 ريال (مرة واحدة)
- مراجعة Google: 1-3 أيام

---

## 🏗️ المرحلة 3: React Native (شهر 6+)

```bash
npx create-expo-app SmartBusinessManager --template blank-typescript
cd SmartBusinessManager

# تثبيت المكتبات الرئيسية
npx expo install expo-speech expo-av expo-notifications
npx expo install @react-native-async-storage/async-storage
npx expo install expo-calendar

# بناء للمتجرين
eas build --platform all
eas submit --platform all
```

**المميزات الإضافية في React Native:**
- ✅ Push Notifications حقيقية
- ✅ تكامل مع تقويم الهاتف
- ✅ الكاميرا للمسح الضوئي
- ✅ أداء أسرع
- ✅ Face ID / Touch ID

---

## 📞 الدعم والتواصل
**شركة الابتكارات الذكية للاستشارات والأبحاث**
info@sifc.com.sa
"# sbm-pwa" 
