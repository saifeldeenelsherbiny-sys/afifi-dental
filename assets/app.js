(function () {
var PHONE_INTL = '201004927692', PHONE_LOCAL = '01004927692';
var T = {
    ar: {
        logo: 'عيادة عفيفي للأسنان', toggle: 'English', kicker: 'مدينة نصر، القاهرة',
        h1: 'ابتسامتك في أيدٍ أمينة',
        sub: 'احجز موعدك في عيادة عفيفي للأسنان في دقيقة: املأ البيانات وسنستقبل طلبك على واتساب، ثم نؤكد معك الموعد المتاح.',
        wa: 'احجز على واتساب', call: 'اتصل', f1: 'حجز سريع على واتساب', f2: 'مدينة نصر', f3: 'كل خدمات الأسنان',
        waMsg: 'السلام عليكم، أريد حجز موعد في عيادة عفيفي للأسنان. ممكن أعرف المواعيد المتاحة؟',
        bh: 'احجز موعدك', bsub: 'عند الضغط على تأكيد يفتح واتساب برسالة جاهزة بكل بياناتك، وتضغط إرسال.',
        ln: 'الاسم بالكامل', lp: 'رقم الموبايل', ls: 'الخدمة', ld: 'اليوم المفضل', lt: 'الفترة المفضلة',
        bb: 'تأكيد وإرسال على واتساب', bn: 'لن يُرسل شيء قبل أن تضغط إرسال داخل واتساب.',
        e1: 'اكتب اسمك.', e2: 'اكتب رقم موبايل مصري صحيح (11 رقم).', e3: 'اختر اليوم المفضل.',
        times: ['صباحًا', 'بعد الظهر', 'مساءً', 'أي وقت مناسب'],
        svc: [
            ['كشف واستشارة', 'فحص شامل وخطة علاج واضحة.'], ['تنظيف الأسنان', 'إزالة الجير والتصبغات.'],
            ['حشو الأسنان', 'علاج التسوس وترميم السن.'], ['علاج العصب', 'علاج جذور السن الملتهب.'],
            ['تيجان وتركيبات', 'تعويض السن التالف.'], ['تبييض الأسنان', 'ابتسامة أفتح.'],
            ['زراعة الأسنان', 'تعويض السن المفقود.'], ['تقويم الأسنان', 'ضبط وضع الأسنان.'],
        ],
        ph: 'خدماتنا', pnote: 'السعر يُحدد بعد الكشف ويُبلغ به المريض قبل بدء العلاج.', pcol: 'الخدمة', pcol2: 'السعر', pval: 'بعد الكشف',
        ah: 'زورونا', al: 'العنوان:', aa: 'مدينة نصر، القاهرة', hl: 'المواعيد:', hh: 'اتصل بنا أو راسلنا على واتساب لمعرفة المواعيد المتاحة.', tl: 'الهاتف:', map: 'افتح الموقع على الخريطة',
        gh: 'لماذا تحجز معنا', g: ['حجز بسيط: رسالة واحدة على واتساب.', 'نؤكد معك الموعد المناسب مباشرة.', 'كل الخدمات الأساسية لصحة الأسنان وتجميلها في مكان واحد.'],
        ft: 'تصميم تجريبي كنموذج لعيادة عفيفي للأسنان. التفاصيل قابلة للتعديل.',
        msgHead: 'السلام عليكم، أريد حجز موعد في عيادة عفيفي للأسنان.', mn: 'الاسم', mp: 'الموبايل', ms: 'الخدمة', md: 'اليوم المفضل', mt: 'الفترة المفضلة', mEnd: 'برجاء تأكيد الموعد المتاح.',
    },
    en: {
        logo: 'Afifi Dental Clinic', toggle: 'العربية', kicker: 'Nasr City, Cairo',
        h1: 'Your smile in safe hands',
        sub: 'Book your visit at Afifi Dental Clinic in a minute: fill in your details, we receive the request on WhatsApp, then confirm an available time with you.',
        wa: 'Book on WhatsApp', call: 'Call', f1: 'Quick booking on WhatsApp', f2: 'Nasr City', f3: 'All dental services',
        waMsg: 'Hello, I would like to book an appointment at Afifi Dental Clinic. What times are available?',
        bh: 'Book an appointment', bsub: 'Tapping confirm opens WhatsApp with a message ready with all your details. You just press send.',
        ln: 'Full name', lp: 'Mobile number', ls: 'Service', ld: 'Preferred day', lt: 'Preferred time of day',
        bb: 'Confirm and send on WhatsApp', bn: 'Nothing is sent until you press send inside WhatsApp.',
        e1: 'Enter your name.', e2: 'Enter a valid Egyptian mobile number (11 digits).', e3: 'Choose a preferred day.',
        times: ['Morning', 'Afternoon', 'Evening', 'Any time'],
        svc: [
            ['Check-up and consultation', 'Full exam and a clear treatment plan.'], ['Teeth cleaning', 'Scaling and stain removal.'],
            ['Fillings', 'Treating cavities and restoring the tooth.'], ['Root canal treatment', 'Treating an infected tooth root.'],
            ['Crowns and prosthetics', 'Replacing a damaged tooth.'], ['Teeth whitening', 'A brighter smile.'],
            ['Dental implants', 'Replacing a missing tooth.'], ['Orthodontics', 'Aligning the teeth.'],
        ],
        ph: 'Our services', pnote: 'The price is set after the examination and told to the patient before treatment starts.', pcol: 'Service', pcol2: 'Price', pval: 'After exam',
        ah: 'Visit us', al: 'Address:', aa: 'Nasr City, Cairo', hl: 'Hours:', hh: 'Call us or message on WhatsApp to ask about available times.', tl: 'Phone:', map: 'Open location on the map',
        gh: 'Why book with us', g: ['Simple booking: one WhatsApp message.', 'We confirm a suitable time with you directly.', 'The core services for dental health and looks, in one place.'],
        ft: 'Sample design made for Afifi Dental Clinic. Details can be edited.',
        msgHead: 'Hello, I would like to book an appointment at Afifi Dental Clinic.', mn: 'Name', mp: 'Mobile', ms: 'Service', md: 'Preferred day', mt: 'Preferred time of day', mEnd: 'Please confirm an available time.',
    },
};
var MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('عيادة عفيفي للأسنان مدينة نصر القاهرة');
function wa(lines) { return 'https://wa.me/' + PHONE_INTL + '?text=' + encodeURIComponent(lines.join('\n')); }
var $ = function (id) { return document.getElementById(id); };
var lang = 'ar';
function render() {
  var t = T[lang], rtl = lang === 'ar', root = $('afi');
  root.dir = rtl ? 'rtl' : 'ltr'; root.lang = lang;
  document.documentElement.lang = lang; document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t[e.getAttribute('data-t')]; });
  document.querySelectorAll('[data-wa]').forEach(function (e) { e.href = wa([t.waMsg]); });
  $('afi-float-label').textContent = rtl ? 'احجز' : 'Book';
  $('afi-float').setAttribute('aria-label', t.wa);
  var sv = $('afi-svc'), cur = sv.selectedIndex < 0 ? 0 : sv.selectedIndex;
  sv.innerHTML = t.svc.map(function (s, i) { return '<option value="' + i + '">' + s[0] + '</option>'; }).join('');
  sv.selectedIndex = cur;
  var tm = $('afi-time'), ct = tm.selectedIndex < 0 ? 0 : tm.selectedIndex;
  tm.innerHTML = t.times.map(function (x, i) { return '<option value="' + i + '">' + x + '</option>'; }).join('');
  tm.selectedIndex = ct;
  $('afi-body').innerHTML = t.svc.map(function (s) { return '<tr><td><strong>' + s[0] + '</strong><span>' + s[1] + '</span></td><td>' + t.pval + '</td></tr>'; }).join('');
  $('afi-g').innerHTML = t.g.map(function (x) { return '<p>' + x + '</p>'; }).join('');
  $('afi-err').textContent = '';
  updateForm();
}
function digits() { return $('afi-phone').value.replace(/[\s-]/g, ''); }
function updateForm() {
  var t = T[lang];
  $('afi-submit').href = wa([t.msgHead, t.mn + ': ' + $('afi-name').value.trim(), t.mp + ': ' + digits(), t.ms + ': ' + t.svc[$('afi-svc').value || 0][0], t.md + ': ' + $('afi-day').value, t.mt + ': ' + t.times[$('afi-time').value || 0], t.mEnd]);
}
['afi-name', 'afi-phone', 'afi-svc', 'afi-day', 'afi-time'].forEach(function (id) {
  $(id).addEventListener('input', updateForm); $(id).addEventListener('change', updateForm);
});
$('afi-day').min = new Date().toISOString().slice(0, 10);
$('afi-toggle').addEventListener('click', function () { lang = lang === 'ar' ? 'en' : 'ar'; render(); });
$('afi-submit').addEventListener('click', function (e) {
  var t = T[lang];
  var m = !$('afi-name').value.trim() ? t.e1 : !/^01[0125]\d{8}$/.test(digits()) ? t.e2 : !$('afi-day').value ? t.e3 : '';
  $('afi-err').textContent = m; if (m) e.preventDefault(); else updateForm();
});
render();
})();
