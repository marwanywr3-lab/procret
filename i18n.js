// لغة الواجهة: العربي هو الأصل، وهذا قاموس الإنجليزي
(()=>{
const EN={
'معاينة':'Preview','تعديل':'Edit','المحتوى':'Content','القوالب':'Themes','التصميم':'Design',
'الوضع الفاتح':'Light mode','الوضع الداكن':'Dark mode',
'انشر صفحتي':'Publish my page','حفظ التغييرات':'Save changes','انسخ الرابط':'Copy link','رابط التعديل السري':'Secret edit link','صفحة جديدة':'New page','اسم صفحتك':'Your page name',
'المسودة كبيرة، ما انحفظت في المتصفح':'The draft is too large to save in this browser','انتسخ رابط صفحتك':'Page link copied','انتسخ. احتفظ فيه ولا تعطيه أحد':'Copied. Keep it and share it with no one','انتسخ':'Copied','انسخ الرابط يدوياً':'Copy the link',
'متأكد إنك حفظت رابط التعديل السري؟':'Have you saved your secret edit link?',
'الاسم: من 2 إلى 30 حرف إنجليزي أو رقم أو - ، ومو محجوز':'Name: 2 to 30 English letters, digits or -, and not reserved',
'الاسم محجوز، جرّب غيره':'That name is taken, try another','الصفحة كبيرة، صغّر الصور':'The page is too large, use smaller images','رابط التعديل غير صحيح':'The edit link is not valid','محاولات كثيرة، انتظر شوي':'Too many attempts, wait a bit','ما قدرت أوصل للخادم، مسودتك محفوظة':'Could not reach the server. Your draft is saved','ما قدرت أحمّل الصفحة':'Could not load the page','ما قدرت أقرأ الصورة':'Could not read the image',
'صفحتك جاهزة 🎉':'Your page is ready 🎉','انسخ رابط التعديل السري واحفظه. بدونه ما تقدر تعدل من جهاز ثاني.':'Copy your secret edit link and keep it. Without it you cannot edit from another device.','انسخ رابط الصفحة':'Copy page link','انسخ رابط التعديل السري':'Copy secret edit link','تمام':'Done',
'غيّر الصورة':'Change image','ارفع صورة':'Upload image','حذف':'Remove','ابحث: instagram, mail…':'Search: instagram, mail…','بدون':'None','إغلاق':'Close',
'زر رابط':'Link button','صف أيقونات':'Icon row','عنوان':'Heading','نص':'Text','صورة':'Image','فاصل':'Divider',
'الرابط':'URL','عنوان الزر':'Button label','وصف صغير (اختياري)':'Short description (optional)','غيّر الأيقونة':'Change icon','اختر أيقونة':'Choose icon','زر مميز (يلمع)':'Featured button (shine)','لون الزر':'Button color','لون الكتابة':'Text color','رجّع لون القالب':'Use theme color','لون خاص لهذا الزر':'Custom color for this button','العنوان':'Heading','النص':'Text','الصورة':'Image','وصف الصورة':'Image description','أضف أيقونة':'Add icon','خط فاصل بين العناصر':'A line between items',
'الاسم':'Name','النبذة':'Bio','شارة الحالة (اختياري)':'Status badge (optional)','متاح للعمل':'Open to work','صورتك':'Your photo','غلاف فوق الصفحة':'Cover image','محتوى الصفحة':'Page content','أضف حساب أو وسيلة تواصل':'Add an account or contact','أضف عنصر':'Add an element',
'ابدأ من قالب':'Start from a theme','رمادي فاتح':'Light gray','رمادي داكن':'Dark gray','أسود':'Black','أبيض':'White','بنفسجي':'Violet','ليلي':'Night','غروب':'Sunset','نعناع':'Mint','ورق':'Paper','أسود فاخر':'Luxe black','نيون':'Neon','سماوي':'Sky',
'الخلفية':'Background','نوعها':'Type','تدرج':'Gradient','سادة':'Solid','شفق متحرك':'Aurora','نقاط':'Dots','شبكة':'Grid','اللون الأول':'First color','اللون الثاني':'Second color','زاوية التدرج':'Gradient angle','صورة الخلفية':'Background image','تعتيم الصورة':'Image dimming',
'الألوان':'Colors','الكتابة':'Text','المميز':'Accent','الأزرار':'Buttons','كتابة الأزرار':'Button text','الشكل':'Style','ممتلئ':'Filled','إطار':'Outline','زجاجي':'Glass','ناعم':'Soft','ظل حاد':'Hard shadow','بسهم':'Arrow','انسيابي':'Flow','استدارة الحواف':'Corner radius','ارتفاع الزر':'Button height','المسافة بين العناصر':'Spacing',
'التخطيط':'Layout','ترتيب الأزرار':'Button arrangement','قائمة':'List','عمودين':'Two columns','مربعات':'Tiles','المحاذاة':'Alignment','وسط':'Center','جانب':'Side','اتجاه الصفحة':'Page language','عربي':'Arabic','عرض الصفحة':'Page width',
'الصورة والخط':'Photo and font','شكل الصورة':'Photo shape','دائرة':'Circle','مدورة':'Rounded','مربع':'Square','إخفاء':'Hidden','حجم الصورة':'Photo size','إطار حول الصورة':'Ring around photo','الخط':'Font','حجم الخط':'Font size','حركة الدخول':'Entrance animation','صعود':'Rise','ظهور':'Fade','قفزة':'Pop','إخفاء عبارة PROCRET أسفل الصفحة':'Hide the PROCRET line at the bottom',
'واتساب':'WhatsApp','انستقرام':'Instagram','إكس':'X','سناب شات':'Snapchat','تيك توك':'TikTok','يوتيوب':'YouTube','تيليجرام':'Telegram','ثريدز':'Threads','فيسبوك':'Facebook','تويتش':'Twitch','كيك':'Kick','اتصال':'Call','إيميل':'Email','رقم الجوال':'Mobile number','اسم الحساب':'Username','الإيميل':'Email address',
'الصفحة غير موجودة':'Page not found','تعذّر الاتصال بالخادم':'Could not reach the server','حاول بعد شوي.':'Try again shortly.','أنشئ هذه الصفحة':'Create this page','الرئيسية':'Home',
};
let saved=null;try{saved=JSON.parse(localStorage.getItem('procret.lang'))}catch{}
// المحرر عربي إلا إذا اختار المستخدم؛ الزائر لصفحة منشورة على حسب متصفحه
const home=/^\/(index\.html)?$/.test(location.pathname);
let lang=saved||(home||/^ar/i.test(navigator.language)?'ar':'en');
const apply=()=>{const d=document.documentElement;d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
  document.title=lang==='ar'?'PROCRET | صفحتك برابط واحد':'PROCRET | Your page in one link'};
apply();
window.I18N={get lang(){return lang},T:s=>lang==='en'?EN[s]??s:s,
  set(l){lang=l;try{localStorage.setItem('procret.lang',JSON.stringify(l))}catch{}apply()}};
})();
