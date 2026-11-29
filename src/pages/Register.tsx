import React, { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { AlertCircle, CheckCircle2, UploadCloud, FileText, Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext.js';
import { EditorialShell } from '../components/home/EditorialShell.js';
import { EditorialPageHero } from '../components/home/EditorialPageHero.js';
import { SLOT, photo } from '../components/home/images.js';
import { api, ApiError, Region } from '../lib/ophea-api-client.js';

const copy: Record<string, Record<string, string>> = {
  en: {
    official:'Official Membership Registration Form', tagline:'Empowering Hospitality Excellence, Innovation & Entrepreneurship Across Oromia',
    intro:'Complete all applicable sections. Fields marked * are required.', s1:'1. Membership Category Selection', s2:'2. Personal Information', s3:'3. Current Employment & Business Status', s4:'4. Educational Qualifications', s5:'5. Professional Certifications & Licenses', s6:'6. Work & Entrepreneurial Experience', s7:'7. Special Skills & Languages', s8:'8. Areas of Expertise & Association Interests', s9:'9. Membership Fee Schedule & Payment Details', s10:'10. Supporting Documents Checklist', s11:'11. Declaration & Agreement',
    categoryHelp:'Select the category that best describes your current role in hospitality and tourism.', professional:'Hospitality Professional', entrepreneur:'Hospitality Entrepreneur / Business Owner', corporate:'Corporate / Institutional Member', associate:'Associate Member',
    fullName:"Full Name (First, Father's, Grandfather's)", gender:'Gender', male:'Male', female:'Female', dob:'Date of Birth', nationality:'Nationality', nationalId:'National ID / Fayda ID / Passport No.', phone:'Primary Phone Number', secondaryPhone:'Secondary / WhatsApp Number', email:'Email Address', region:'Region / City Administration', zone:'Zone / Sub-City', woreda:'Woreda / Kebele / House No.', city:'City / Town', emergencyName:'Emergency Contact Full Name', relationship:'Relationship to Applicant', emergencyPhone:'Emergency Contact Phone', alternatePhone:'Alternate Emergency Phone',
    employment:'Current Employment Status', employed:'Employed (Full/Part-time)', selfEmployed:'Self-Employed / Entrepreneur', freelancer:'Freelancer / Consultant', jobSeeker:'Job Seeker', organization:'Current Organization / Business Name', jobTitle:'Current Job Title / Position', workplace:'Workplace Location (City / Zone)', yearsRole:'Years in Current Role', tin:'Business TIN / Registration No. (Entrepreneurs)', established:'Year Established & Number of Employees', industry:'Business / Industry Sub-Sector (select all that apply)',
    hotel:'Hotel / Resort / Lodge', restaurant:'Restaurant / Cafe / Catering', tour:'Tour & Travel Agency', events:'Event Management & MICE', education:'Hospitality Education & Training', supply:'Supply Chain / Hospitality Tech', eco:'Eco-Tourism / Cultural Heritage', other:'Other',
    qualification:'Qualification Level (PhD, MSc, BSc, TVET, Certificate)', field:'Field of Study / Specialization', institution:'Institution / University Name', country:'Country', graduation:'Graduation Year', addRows:'Complete up to the available rows; leave unused rows blank.', certification:'Certification / License Name', issuer:'Issuing Body / Organization', issueDate:'Issue Date', expiryDate:'Expiry Date (if applicable)', experienceOrg:'Organization / Business Name', responsibilities:'Key Responsibilities & Achievements', startDate:'Start Date (MM/YYYY)', endDate:'End Date (MM/YYYY)', totalYears:'Total Cumulative Years of Experience in Hospitality / Tourism',
    languageProficiency:'Language Proficiency (Basic, Conversational, Fluent, or Native)', afaan:'Afaan Oromoo', amharic:'Amharic', english:'English', arabic:'Arabic', french:'French', technical:'Technical & Hospitality Software Skills', core:'Core Industry & Specialized Skills', expertise:'Areas of Expertise Acquired (mentor, trainer, or consultant)', interests:'Areas of Interest in OHPEA',
    expertise1:'Hotel & Resort Operations', expertise2:'Food & Beverage / Culinary Arts', expertise3:'Eco-Tourism & Cultural Tourism', expertise4:'Hospitality Entrepreneurship & Planning', expertise5:'Marketing, Branding & Digital Presence', expertise6:'Human Resources & Staff Training', expertise7:'Quality Assurance & Customer Experience', expertise8:'Financial & Revenue Management', expertise9:'Event & Conference Management',
    interest1:'Networking & Business Partnerships', interest2:'Professional Development & Workshops', interest3:'Mentorship (Seeking / Becoming a Mentor)', interest4:'Policy Advocacy & Industry Representation', interest5:'Access to Finance & Investment', interest6:'Research & Oromia Tourism Promotion', interest7:'Volunteering on Association Committees', interest8:'Job Placement & Career Support',
    feeNote:'Please confirm the current tariff with the OHPEA Secretariat before payment.', feeCategory:'Membership Category', regFee:'One-Time Registration Fee', annual:'Annual Subscription', total:'Total Due Upon Joining', associateFee:'Associate / Student Member', professionalFee:'Hospitality Professional', entrepreneurFee:'Hospitality Entrepreneur / Business Owner', corporateFee:'Corporate / Institutional Member', bank:'Official Bank & Mobile Money Payment Details', accountHolder:'Account Holder: Oromia Hospitality Professionals and Entrepreneurs Association (OHPEA)', platform:'Bank / Payment Platform', account:'Account Number / Merchant ID', branch:'Branch / Payment Note', cbo:'Cooperative Bank of Oromia (CBO)', cbe:'Commercial Bank of Ethiopia (CBE)', awash:'Awash Bank', mobileMoney:'Mobile Money (Telebirr / CBE Birr / E-Birr)', paymentConfirm:'Applicant Payment Confirmation', paymentMethod:'Payment Method', transfer:'Bank Deposit / Transfer', cash:'Cash at Office', bankUsed:'Bank / Platform Used', receipt:'Transaction / Receipt Reference No.', amount:'Amount Paid (ETB) & Date',
    docsHelp:'Upload clear copies of the following supporting documents. PDF, JPG, and PNG files are accepted.', photo:'Passport-size photograph (or digital photo)', idCopy:'Copy of National ID / Fayda ID / Passport', cv:'Updated Curriculum Vitae (CV) or Company Profile', academicDocs:'Academic Degrees / TVET Certificates', licenses:'Professional Licenses or Business Registration', paymentProof:'Proof of Membership Fee Payment (bank slip / screenshot)', upload:'Choose file(s)', noFile:'No file selected', declarationText:'I hereby apply for membership in OHPEA. I certify that all information provided is true, complete, and accurate to the best of my knowledge. I agree to abide by the Association bylaws, code of ethics, and regulations, and to pay the required annual membership dues promptly.', applicantName:"Applicant's Full Name", signature:"Applicant's Signature (type full name)", date:'Date (DD/MM/YYYY)', submit:'Submit Membership Application', submitting:'Submitting application…', success:'Application received', successText:'Your official membership application has been submitted successfully.',
  },
  om: {
    official:'Unka Galmee Miseensummaa Sirnaawaa', tagline:'Oromiyaa keessatti ogummaa keessummeessuu, kalaqaafi abbootii hojii jajjabeessuu', intro:'Kutaa si ilaallatu hunda guuti. Bakkeewwan * mallatteeffaman dirqama.', s1:'1. Ramaddii Miseensummaa', s2:'2. Odeeffannoo Dhuunfaa', s3:'3. Hojii fi Haala Daldalaa Amma', s4:'4. Barnoota', s5:'5. Ragaa Ogummaa fi Hayyama', s6:'6. Muuxannoo Hojii fi Daldalaa', s7:'7. Dandeettii Addaa fi Afaanota', s8:'8. Muuxannoo fi Fedhii Waldaa', s9:'9. Kaffaltii Miseensummaa fi Odeeffannoo Kaffaltii', s10:'10. Tarree Sanadoota Deeggarsaa', s11:'11. Ibsa fi Waliigaltee', categoryHelp:'Ramaddii gahee kee damee keessummeessuu fi tuurizimii keessatti ibsu filadhu.', professional:'Ogeessa Keessummeessuu', entrepreneur:'Abbaa Daldalaa Keessummeessuu', corporate:'Miseensa Dhaabbataa', associate:'Miseensa Walqabataa', fullName:'Maqaa Guutuu', gender:'Saala', male:'Dhiira', female:'Dubartii', dob:'Guyyaa Dhalootaa', nationality:'Lammummaa', nationalId:'Lakkoofsa Eenyummaa / Faydaa / Paaspoortii', phone:'Lakkoofsa Bilbila Ijoo', secondaryPhone:'Bilbila Lammaffaa / WhatsApp', email:'Imeelii', region:'Naannoo / Bulchiinsa Magaalaa', zone:'Godina / Kutaa Magaalaa', woreda:'Aanaa / Ganda / Lakkoofsa Manaa', city:'Magaalaa', emergencyName:'Maqaa Nama Yeroo Balaa', relationship:'Hariiroo', emergencyPhone:'Bilbila Nama Yeroo Balaa', alternatePhone:'Bilbila Biraa', employment:'Haala Hojii Amma', employed:'Hojii Qacarrii', selfEmployed:'Ofiin Hojjeataa / Abbaa Daldalaa', freelancer:'Bilisa / Gorsaa', jobSeeker:'Hojii Barbaadaa', organization:'Maqaa Dhaabbata / Daldalaa', jobTitle:'Sadarkaa Hojii', workplace:'Bakka Hojii', yearsRole:'Waggaa Gahee Amma', tin:'TIN / Lakkoofsa Galmee Daldalaa', established:'Waggaa Hundeeffame fi Baay’ina Hojjettootaa', industry:'Damee Daldalaa', hotel:'Hoteela / Resort / Lodge', restaurant:'Mana Nyaataa / Kaafee / Nyaata Qopheessuu', tour:'Ejensii Imala', events:'Bulchiinsa Sagantaa fi MICE', education:'Barnoota Keessummeessuu', supply:'Dhiyeessii / Teeknooloojii', eco:'Tuurizimii Naannoo / Aadaa', other:'Kan Biraa', qualification:'Sadarkaa Barnootaa', field:'Damee Barnootaa', institution:'Maqaa Dhaabbata Barnootaa', country:'Biyya', graduation:'Waggaa Eebbifame', addRows:'Tarreewwan hin barbaachifne duwwaa dhiisi.', certification:'Maqaa Ragaa / Hayyamaa', issuer:'Qaama Ragaa Kenne', issueDate:'Guyyaa Kenname', expiryDate:'Guyyaa Xumuraa', experienceOrg:'Maqaa Dhaabbata', responsibilities:'Itti Gaafatamummaa fi Milkaa’ina', startDate:'Guyyaa Jalqabaa', endDate:'Guyyaa Xumuraa', totalYears:'Waggaa Muuxannoo Waliigalaa', languageProficiency:'Sadarkaa Afaanii', afaan:'Afaan Oromoo', amharic:'Amaariffa', english:'Ingiliffa', arabic:'Arabiffa', french:'Faransaayiffa', technical:'Dandeettii Teeknooloojii Hojii', core:'Dandeettii Ijoo Damee', expertise:'Damee Ogeessummaa', interests:'Fedhii OHPEA Keessatti', feeNote:'Kaffaltii dura Waajjira OHPEA mirkaneessi.', feeCategory:'Ramaddii Miseensummaa', regFee:'Kaffaltii Galmee', annual:'Kaffaltii Waggaa', total:'Waliigala Kaffaltii', associateFee:'Miseensa Walqabataa / Barataa', professionalFee:'Ogeessa Keessummeessuu', entrepreneurFee:'Abbaa Daldalaa', corporateFee:'Miseensa Dhaabbataa', bank:'Odeeffannoo Baankii fi Kaffaltii Bilbilaa', accountHolder:'Abbaa Herregaa: OHPEA', platform:'Baankii / Tajaajila Kaffaltii', account:'Lakkoofsa Herregaa', branch:'Damee / Yaadannoo', cbo:'Baankii Cooperative Oromiyaa', cbe:'Baankii Daldala Itoophiyaa', awash:'Baankii Awash', mobileMoney:'Kaffaltii Bilbilaa', paymentConfirm:'Mirkaneessa Kaffaltii', paymentMethod:'Mala Kaffaltii', transfer:'Baankii', cash:'Maallaqa Waajjiraatti', bankUsed:'Baankii / Tajaajila', receipt:'Lakkoofsa Ragaa Kaffaltii', amount:'Maallaqa Kaffalame (ETB) fi Guyyaa', docsHelp:'Sanadoota armaan gadii olkaa’i. PDF, JPG fi PNG ni fudhatama.', photo:'Suuraa paaspoortii', idCopy:'Waraqaa Eenyummaa / Faydaa / Paaspoortii', cv:'CV ykn Ibsa Dhaabbataa', academicDocs:'Ragaa Barnootaa', licenses:'Hayyama Ogummaa ykn Galmee Daldalaa', paymentProof:'Ragaa Kaffaltii', upload:'Faayilii filadhu', noFile:'Faayiliin hin filatamne', declarationText:'Miseensa OHPEA ta’uuf nan iyyadha. Odeeffannoon ani kenne dhugaa fi guutuu ta’uu mirkaneessa. Seera, naamusaafi dambii Waldaa nan kabaja; kaffaltii miseensummaa waggaa nan kaffala.', applicantName:'Maqaa Iyyataa', signature:'Mallattoo (maqaa guutuu barreessi)', date:'Guyyaa', submit:'Iyyata Galchi', submitting:'Iyyata ergaa jira…', success:'Iyyatni fudhatame', successText:'Iyyatni miseensummaa kee milkaa’inaan ergame.'
  },
  am: {
    official:'ይፋዊ የአባልነት ምዝገባ ቅጽ', tagline:'በኦሮሚያ የሆቴልና ቱሪዝም ሙያን፣ ፈጠራን እና ሥራ ፈጠራን ማበረታታት', intro:'የሚመለከቱዎትን ክፍሎች ይሙሉ። * የተሰየሙት አስፈላጊ ናቸው።', s1:'1. የአባልነት ምድብ', s2:'2. የግል መረጃ', s3:'3. የአሁኑ የሥራና የንግድ ሁኔታ', s4:'4. የትምህርት ብቃት', s5:'5. የሙያ ሰርተፊኬቶችና ፈቃዶች', s6:'6. የሥራና የሥራ ፈጠራ ልምድ', s7:'7. ልዩ ክህሎቶችና ቋንቋዎች', s8:'8. የሙያ መስኮችና የማህበሩ ፍላጎቶች', s9:'9. የአባልነት ክፍያና የክፍያ ዝርዝር', s10:'10. የድጋፍ ሰነዶች ዝርዝር', s11:'11. መግለጫና ስምምነት', categoryHelp:'በሆቴልና ቱሪዝም ዘርፍ ያለዎትን ሚና የሚገልጽ ምድብ ይምረጡ።', professional:'የሆቴል ባለሙያ', entrepreneur:'የሆቴል ንግድ ባለቤት', corporate:'ድርጅታዊ አባል', associate:'ተባባሪ አባል', fullName:'ሙሉ ስም', gender:'ፆታ', male:'ወንድ', female:'ሴት', dob:'የትውልድ ቀን', nationality:'ዜግነት', nationalId:'ብሔራዊ መታወቂያ / ፋይዳ / ፓስፖርት ቁጥር', phone:'ዋና ስልክ ቁጥር', secondaryPhone:'ሁለተኛ / WhatsApp ስልክ', email:'ኢሜይል አድራሻ', region:'ክልል / ከተማ አስተዳደር', zone:'ዞን / ክፍለ ከተማ', woreda:'ወረዳ / ቀበሌ / የቤት ቁጥር', city:'ከተማ', emergencyName:'የአደጋ ጊዜ ተጠሪ ሙሉ ስም', relationship:'ከአመልካቹ ጋር ያለ ግንኙነት', emergencyPhone:'የአደጋ ጊዜ ስልክ', alternatePhone:'ተጨማሪ የአደጋ ጊዜ ስልክ', employment:'የአሁኑ የሥራ ሁኔታ', employed:'ተቀጣሪ', selfEmployed:'የራሱ ሥራ / ነጋዴ', freelancer:'ነፃ ባለሙያ / አማካሪ', jobSeeker:'ሥራ ፈላጊ', organization:'የድርጅት / ንግድ ስም', jobTitle:'የሥራ መደብ', workplace:'የሥራ ቦታ', yearsRole:'በአሁኑ መደብ ያሉት ዓመታት', tin:'የንግድ TIN / የምዝገባ ቁጥር', established:'የተመሠረተበት ዓመትና የሠራተኞች ብዛት', industry:'የንግድ / ኢንዱስትሪ ንዑስ ዘርፍ', hotel:'ሆቴል / ሪዞርት / ሎጅ', restaurant:'ምግብ ቤት / ካፌ / ካተሪንግ', tour:'የጉዞ ድርጅት', events:'የዝግጅት አስተዳደር', education:'የሆቴል ትምህርትና ሥልጠና', supply:'የአቅርቦት ሰንሰለት / ቴክኖሎጂ', eco:'ኢኮ ቱሪዝም / ባህላዊ ቅርስ', other:'ሌላ', qualification:'የትምህርት ደረጃ', field:'የትምህርት መስክ', institution:'የተቋም / ዩኒቨርሲቲ ስም', country:'አገር', graduation:'የተመረቁበት ዓመት', addRows:'የማይጠቀሙባቸውን ረድፎች ባዶ ይተዉ።', certification:'የሰርተፊኬት / ፈቃድ ስም', issuer:'የሰጠው ድርጅት', issueDate:'የተሰጠበት ቀን', expiryDate:'የሚያበቃበት ቀን', experienceOrg:'የድርጅት ስም', responsibilities:'ዋና ኃላፊነቶችና ስኬቶች', startDate:'የመጀመሪያ ቀን', endDate:'የመጨረሻ ቀን', totalYears:'ጠቅላላ የልምድ ዓመታት', languageProficiency:'የቋንቋ ብቃት ደረጃ', afaan:'ኦሮምኛ', amharic:'አማርኛ', english:'እንግሊዝኛ', arabic:'ዓረብኛ', french:'ፈረንሳይኛ', technical:'የቴክኖሎጂና የሆቴል ሶፍትዌር ክህሎቶች', core:'ዋና የዘርፍ ክህሎቶች', expertise:'የሙያ ልዩ ችሎታዎች', interests:'በOHPEA ያሉ ፍላጎቶች', feeNote:'ከመክፈልዎ በፊት የአሁኑን ታሪፍ ከOHPEA ሴክሬታሪያት ያረጋግጡ።', feeCategory:'የአባልነት ምድብ', regFee:'የአንድ ጊዜ ምዝገባ ክፍያ', annual:'ዓመታዊ ክፍያ', total:'ጠቅላላ ክፍያ', associateFee:'ተባባሪ / ተማሪ', professionalFee:'የሆቴል ባለሙያ', entrepreneurFee:'የሆቴል ንግድ ባለቤት', corporateFee:'ድርጅታዊ አባል', bank:'የባንክና የሞባይል ክፍያ ዝርዝር', accountHolder:'የሂሳብ ባለቤት: OHPEA', platform:'ባንክ / የክፍያ መድረክ', account:'የሂሳብ ቁጥር', branch:'ቅርንጫፍ / ማስታወሻ', cbo:'የኦሮሚያ ኮኦፕሬቲቭ ባንክ', cbe:'የኢትዮጵያ ንግድ ባንክ', awash:'አዋሽ ባንክ', mobileMoney:'ሞባይል ገንዘብ', paymentConfirm:'የአመልካች ክፍያ ማረጋገጫ', paymentMethod:'የክፍያ ዘዴ', transfer:'የባንክ ተቀማጭ / ማስተላለፍ', cash:'በቢሮ ጥሬ ገንዘብ', bankUsed:'የተጠቀሙበት ባንክ', receipt:'የደረሰኝ ቁጥር', amount:'የተከፈለ መጠንና ቀን', docsHelp:'የሚከተሉትን ሰነዶች ይጫኑ። PDF፣ JPG እና PNG ይቀበላሉ።', photo:'የፓስፖርት መጠን ፎቶ', idCopy:'የመታወቂያ / ፋይዳ / ፓስፖርት ቅጂ', cv:'የተዘመነ CV ወይም የድርጅት መገለጫ', academicDocs:'የትምህርት ዲግሪ / TVET ሰርተፊኬት', licenses:'የሙያ ፈቃድ ወይም የንግድ ምዝገባ', paymentProof:'የአባልነት ክፍያ ማረጋገጫ', upload:'ፋይል ይምረጡ', noFile:'ፋይል አልተመረጠም', declarationText:'የOHPEA አባልነት እጠይቃለሁ። የሰጠሁት መረጃ እውነተኛና ሙሉ መሆኑን አረጋግጣለሁ። የማህበሩን ደንብና የሥነ ምግባር መመሪያ ለማክበር እስማማለሁ።', applicantName:'የአመልካች ሙሉ ስም', signature:'ፊርማ (ሙሉ ስም ይጻፉ)', date:'ቀን', submit:'የአባልነት ማመልከቻ ያስገቡ', submitting:'ማመልከቻ በመላክ ላይ…', success:'ማመልከቻው ደርሷል', successText:'የአባልነት ማመልከቻዎ በተሳካ ሁኔታ ተልኳል።'
  },
  ar: {}, fr: {}
};

// Arabic and French use complete, explicit UI dictionaries; any omitted specialised wording
// falls back to English rather than displaying an untranslated key.
copy.ar = { ...copy.en, official:'استمارة طلب العضوية الرسمية', tagline:'تعزيز التميز والابتكار وريادة الأعمال في قطاع الضيافة في أوروميا', intro:'يرجى إكمال الأقسام ذات الصلة. الحقول المميزة بعلامة * مطلوبة.', s1:'1. اختيار فئة العضوية', s2:'2. المعلومات الشخصية', s3:'3. الوضع الوظيفي والتجاري الحالي', s4:'4. المؤهلات التعليمية', s5:'5. الشهادات والتراخيص المهنية', s6:'6. الخبرة العملية وريادة الأعمال', s7:'7. المهارات الخاصة واللغات', s8:'8. مجالات الخبرة والاهتمامات', s9:'9. رسوم العضوية وتفاصيل الدفع', s10:'10. قائمة المستندات الداعمة', s11:'11. الإقرار والاتفاقية', categoryHelp:'اختر الفئة التي تصف دورك الحالي في قطاع الضيافة والسياحة.', professional:'مهني في قطاع الضيافة', entrepreneur:'رائد أعمال / صاحب عمل', corporate:'عضو مؤسسي', associate:'عضو منتسب', fullName:'الاسم الكامل', gender:'الجنس', male:'ذكر', female:'أنثى', dob:'تاريخ الميلاد', nationality:'الجنسية', nationalId:'رقم الهوية / فايدا / جواز السفر', phone:'رقم الهاتف الأساسي', secondaryPhone:'رقم ثانوي / واتساب', email:'البريد الإلكتروني', region:'الإقليم / إدارة المدينة', zone:'المنطقة / الحي', woreda:'الوريدا / الكبيلي / رقم المنزل', city:'المدينة', emergencyName:'اسم جهة الاتصال للطوارئ', relationship:'صلة القرابة', emergencyPhone:'هاتف الطوارئ', alternatePhone:'هاتف طوارئ بديل', employment:'الحالة الوظيفية الحالية', employed:'موظف', selfEmployed:'عمل حر / رائد أعمال', freelancer:'مستقل / مستشار', jobSeeker:'باحث عن عمل', organization:'اسم المؤسسة / الشركة', jobTitle:'المسمى الوظيفي', workplace:'موقع العمل', yearsRole:'سنوات في الوظيفة الحالية', tin:'الرقم الضريبي / رقم تسجيل النشاط', established:'سنة التأسيس وعدد الموظفين', industry:'القطاع الفرعي للأعمال', qualification:'مستوى المؤهل', field:'مجال الدراسة / التخصص', institution:'اسم المؤسسة التعليمية', country:'الدولة', graduation:'سنة التخرج', certification:'اسم الشهادة / الترخيص', issuer:'الجهة المصدرة', issueDate:'تاريخ الإصدار', expiryDate:'تاريخ الانتهاء', experienceOrg:'اسم المؤسسة / الشركة', responsibilities:'المسؤوليات والإنجازات الرئيسية', startDate:'تاريخ البدء', endDate:'تاريخ الانتهاء', totalYears:'إجمالي سنوات الخبرة', languageProficiency:'مستوى إتقان اللغة', afaan:'الأورومية', amharic:'الأمهرية', english:'الإنجليزية', arabic:'العربية', french:'الفرنسية', technical:'مهارات برامج الضيافة والتقنية', core:'المهارات الأساسية والمتخصصة', expertise:'مجالات الخبرة', interests:'مجالات الاهتمام في OHPEA', feeNote:'يرجى تأكيد الرسوم الحالية مع أمانة OHPEA قبل الدفع.', feeCategory:'فئة العضوية', regFee:'رسوم التسجيل لمرة واحدة', annual:'الاشتراك السنوي', total:'الإجمالي عند الانضمام', bank:'تفاصيل البنك والدفع عبر الهاتف', accountHolder:'صاحب الحساب: OHPEA', platform:'البنك / منصة الدفع', account:'رقم الحساب / معرف التاجر', branch:'الفرع / ملاحظة الدفع', paymentConfirm:'تأكيد دفع مقدم الطلب', paymentMethod:'طريقة الدفع', transfer:'إيداع / تحويل بنكي', cash:'نقداً في المكتب', bankUsed:'البنك / المنصة المستخدمة', receipt:'رقم المعاملة / الإيصال', amount:'المبلغ المدفوع والتاريخ', docsHelp:'أرفق نسخاً واضحة من المستندات التالية. تُقبل ملفات PDF وJPG وPNG.', photo:'صورة شخصية بحجم جواز السفر', idCopy:'نسخة الهوية / فايدا / جواز السفر', cv:'السيرة الذاتية أو ملف الشركة', academicDocs:'الشهادات الأكاديمية / المهنية', licenses:'التراخيص المهنية أو تسجيل الشركة', paymentProof:'إثبات دفع رسوم العضوية', upload:'اختيار ملف', noFile:'لم يتم اختيار ملف', declarationText:'أتقدم بطلب العضوية في OHPEA وأقر بأن جميع المعلومات صحيحة وكاملة حسب علمي. أوافق على الالتزام بلوائح الجمعية ومدونة الأخلاق ودفع الاشتراكات السنوية المطلوبة.', applicantName:'الاسم الكامل لمقدم الطلب', signature:'التوقيع (اكتب الاسم الكامل)', date:'التاريخ', submit:'إرسال طلب العضوية', submitting:'جارٍ إرسال الطلب…', success:'تم استلام الطلب', successText:'تم إرسال طلب العضوية الرسمي بنجاح.' };
copy.fr = { ...copy.en, official:'Formulaire officiel de demande d’adhésion', tagline:'Promouvoir l’excellence, l’innovation et l’entrepreneuriat hôtelier en Oromia', intro:'Veuillez remplir toutes les sections applicables. Les champs marqués * sont obligatoires.', s1:'1. Choix de la catégorie d’adhésion', s2:'2. Informations personnelles', s3:'3. Situation professionnelle et commerciale actuelle', s4:'4. Qualifications scolaires', s5:'5. Certifications et licences professionnelles', s6:'6. Expérience professionnelle et entrepreneuriale', s7:'7. Compétences particulières et langues', s8:'8. Domaines d’expertise et intérêts', s9:'9. Cotisations et modalités de paiement', s10:'10. Liste des pièces justificatives', s11:'11. Déclaration et accord', categoryHelp:'Choisissez la catégorie qui décrit le mieux votre rôle actuel dans l’hôtellerie et le tourisme.', professional:'Professionnel de l’hôtellerie', entrepreneur:'Entrepreneur / propriétaire', corporate:'Membre institutionnel', associate:'Membre associé', fullName:'Nom complet', gender:'Genre', male:'Homme', female:'Femme', dob:'Date de naissance', nationality:'Nationalité', nationalId:'Numéro national / Fayda / passeport', phone:'Téléphone principal', secondaryPhone:'Téléphone secondaire / WhatsApp', email:'Adresse e-mail', region:'Région / administration municipale', zone:'Zone / sous-ville', woreda:'Woreda / kebele / numéro de maison', city:'Ville', emergencyName:'Nom du contact d’urgence', relationship:'Lien avec le demandeur', emergencyPhone:'Téléphone d’urgence', alternatePhone:'Autre téléphone d’urgence', employment:'Situation professionnelle actuelle', employed:'Salarié', selfEmployed:'Indépendant / entrepreneur', freelancer:'Consultant indépendant', jobSeeker:'En recherche d’emploi', organization:'Nom de l’organisation / entreprise', jobTitle:'Intitulé du poste', workplace:'Lieu de travail', yearsRole:'Années dans le poste actuel', tin:'Numéro TIN / immatriculation', established:'Année de création et nombre d’employés', industry:'Sous-secteur d’activité', qualification:'Niveau de qualification', field:'Domaine d’études / spécialisation', institution:'Établissement / université', country:'Pays', graduation:'Année d’obtention', certification:'Nom du certificat / licence', issuer:'Organisme émetteur', issueDate:'Date de délivrance', expiryDate:'Date d’expiration', experienceOrg:'Organisation / entreprise', responsibilities:'Responsabilités et réalisations principales', startDate:'Date de début', endDate:'Date de fin', totalYears:'Nombre total d’années d’expérience', languageProficiency:'Niveau de maîtrise linguistique', afaan:'Afaan Oromoo', amharic:'Amharique', english:'Anglais', arabic:'Arabe', french:'Français', technical:'Compétences en logiciels hôteliers et techniques', core:'Compétences spécialisées', expertise:'Domaines d’expertise', interests:'Centres d’intérêt au sein de OHPEA', feeNote:'Veuillez confirmer le tarif actuel auprès du secrétariat OHPEA avant paiement.', feeCategory:'Catégorie d’adhésion', regFee:'Frais d’inscription uniques', annual:'Cotisation annuelle', total:'Total à l’adhésion', bank:'Coordonnées bancaires et paiement mobile', accountHolder:'Titulaire du compte : OHPEA', platform:'Banque / plateforme de paiement', account:'Numéro de compte / identifiant marchand', branch:'Agence / note de paiement', paymentConfirm:'Confirmation du paiement du demandeur', paymentMethod:'Mode de paiement', transfer:'Dépôt / virement bancaire', cash:'Espèces au bureau', bankUsed:'Banque / plateforme utilisée', receipt:'Référence de transaction / reçu', amount:'Montant payé et date', docsHelp:'Joignez des copies lisibles des documents suivants. Formats PDF, JPG et PNG acceptés.', photo:'Photo format passeport', idCopy:'Copie de la pièce d’identité / Fayda / passeport', cv:'CV à jour ou profil de l’entreprise', academicDocs:'Diplômes / certificats TVET', licenses:'Licences professionnelles ou immatriculation', paymentProof:'Preuve de paiement des frais d’adhésion', upload:'Choisir un fichier', noFile:'Aucun fichier sélectionné', declarationText:'Je demande mon adhésion à OHPEA et certifie que les informations fournies sont exactes et complètes. J’accepte de respecter les statuts, le code d’éthique et les règlements de l’association, et de payer les cotisations annuelles.', applicantName:'Nom complet du demandeur', signature:'Signature (saisir le nom complet)', date:'Date', submit:'Envoyer la demande d’adhésion', submitting:'Envoi de la demande…', success:'Demande reçue', successText:'Votre demande officielle d’adhésion a été envoyée avec succès.' };


copy.en.idType = 'ID Document Type';
copy.om.idType = 'Gosa Waraqaa Eenyummaa';
copy.am.idType = 'የመታወቂያ ሰነድ ዓይነት';
copy.ar.idType = 'نوع وثيقة الهوية';
copy.fr.idType = 'Type de pièce d’identité';

const input = 'w-full min-w-0 rounded-none border-0 border-b border-ink/30 bg-transparent px-0.5 py-2.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-ink';
const label = 'mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55';
const sectionTitle = 'font-display text-3xl leading-tight text-ink md:text-4xl';
const card = 'rounded-xl border border-ink/15 bg-white/70 p-4 transition hover:border-ink/40';
const feeOptions = [
  { value: 'Associate', title: 'Associate / Student Member', registration: 200, annual: 500 },
  { value: 'Professional', title: 'Hospitality Professional', registration: 500, annual: 1500 },
  { value: 'Entrepreneur', title: 'Hospitality Entrepreneur / Business Owner', registration: 1000, annual: 3000 },
  { value: 'Corporate', title: 'Corporate / Institutional Member', registration: 2500, annual: 10000 },
];
const paymentMethods = ['Cooperative Bank of Oromia (CBO)', 'Commercial Bank of Ethiopia (CBE)', 'Awash Bank', 'Telebirr', 'CBE Birr', 'E-Birr'];
const stepTitles = [
  'Membership & Personal Information', 'Current Employment & Business Status', 'Education', 'Professional Certifications',
  'Employment History', 'Languages & Skills', 'Expertise & Association Interests', 'Membership & Payment', 'Documents & Declaration'
];

export const Register: React.FC = () => {
  const { t, language, isRtl } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [stepValidationError, setStepValidationError] = useState('');
  const [regions, setRegions] = useState<Region[]>([]);
  const [regionsLoading, setRegionsLoading] = useState(true);
  const [regionsError, setRegionsError] = useState('');
  const [step, setStep] = useState(0);

  useEffect(() => {
    let active = true;
    api.getRegions().then((items) => { if (active && Array.isArray(items)) setRegions(items); })
      .catch(() => { if (active) setRegionsError('Unable to load regions. Please refresh and try again.'); })
      .finally(() => { if (active) setRegionsLoading(false); });
    return () => { active = false; };
  }, []);

  const { register, handleSubmit, watch, trigger, setValue, control, formState: { errors } } = useForm<Record<string, any>>({
    mode: 'onChange', reValidateMode: 'onChange', shouldUnregister: false,
    defaultValues: {
      membershipCategory: '', gender: '', idType: 'fayda', employmentStatus: '', declaration: false,
      paymentInformationConfirmed: false, membershipTermsAccepted: false,
      education: [], certifications: [], experience: [], languagesKnown: [], paymentMethod: '',
      phone: '', secondaryPhone: '', emergencyContactPhone: '', alternateEmergencyPhone: '',
    },
  });
  const educationArray = useFieldArray({ control, name: 'education' });
  const certificationArray = useFieldArray({ control, name: 'certifications' });
  const experienceArray = useFieldArray({ control, name: 'experience' });
  const lang = copy[language] || copy.en;
  const tr = (key: string) => lang[key] || copy.en[key] || t(`register.${key}`, key);
  const nationality = String(watch('nationality') || '');
  const isEthiopian = /ethiop/i.test(nationality);
  const selectedCategory = String(watch('membershipCategory') || '');
  const selectedFee = feeOptions.find((item) => item.value === selectedCategory);
  const money = (amount: number) => `${amount.toLocaleString('en-US')} ETB`;

  // Keep the +251 prefix synchronized for every phone field. Inputs are rendered directly
  // in this component (not as nested component types), so React never remounts them per keystroke.
  useEffect(() => {
    if (!isEthiopian) return;
    (['phone', 'secondaryPhone', 'emergencyContactPhone', 'alternateEmergencyPhone'] as const).forEach((name) => {
      const current = String(watch(name) || '');
      if (!current) setValue(name, '+251', { shouldValidate: false });
      else if (!current.startsWith('+251')) {
        const digits = current.replace(/\D/g, '').replace(/^251/, '').slice(0, 9);
        setValue(name, `+251${digits}`, { shouldValidate: false });
      }
    });
  }, [isEthiopian, setValue, watch]);

  const regionOptions: [string, string][] = regions.map((region) => {
    const localized = region.name;
    const name = typeof localized === 'string' ? localized : localized?.[language as keyof typeof localized] || localized?.en || localized?.om || localized?.am || region.id;
    return [region.id, name] as [string, string];
  });
  const categories: [string, string][] = [['Professional', tr('professional')], ['Entrepreneur', tr('entrepreneur')], ['Corporate', tr('corporate')], ['Associate', tr('associate')]];
  const industries: [string, string][] = [['Hotel / Resort / Lodge', tr('hotel')], ['Restaurant / Cafe / Catering', tr('restaurant')], ['Hospitality Services Business', 'Hospitality Services Business'], ['Event Management & MICE', tr('events')], ['Hospitality Education & Training', tr('education')], ['Supply Chain / Hospitality Tech', tr('supply')], ['Hospitality & Cultural Heritage', 'Hospitality & Cultural Heritage'], ['Other', tr('other')]];
  const expertise: [string, string][] = [['Hotel & Resort Operations', tr('expertise1')], ['Food & Beverage / Culinary Arts', tr('expertise2')], ['Hospitality & Cultural Heritage', 'Hospitality & Cultural Heritage'], ['Hospitality Entrepreneurship & Planning', tr('expertise4')], ['Marketing, Branding & Digital Presence', tr('expertise5')], ['Human Resources & Staff Training', tr('expertise6')], ['Quality Assurance & Customer Experience', tr('expertise7')], ['Financial & Revenue Management', tr('expertise8')], ['Event & Conference Management', tr('expertise9')], ['Other', tr('other')]];
  const interests: [string, string][] = [['Networking & Business Partnerships', tr('interest1')], ['Professional Development & Workshops', tr('interest2')], ['Mentorship', tr('interest3')], ['Policy Advocacy & Industry Representation', tr('interest4')], ['Access to Finance & Investment', tr('interest5')], ['Research & Oromia Hospitality Promotion', 'Research & Oromia Hospitality Promotion'], ['Volunteering on Association Committees', tr('interest7')], ['Job Placement & Career Support', tr('interest8')]];
  const languages: [string, string][] = [['Afaan Oromoo', tr('afaan')], ['Amharic', tr('amharic')], ['English', tr('english')], ['Arabic', tr('arabic')], ['French', tr('french')], ['Other', tr('other')]];

  const renderField = (name: string, title: string, options: { type?: string; required?: boolean; placeholder?: string; min?: string; max?: string } = {}) => {
    const { type = 'text', required = false, placeholder = '', min, max } = options;
    const fieldError = (errors as any)[name];
    return <label className="block min-w-0" key={name}>
      <span className={label}>{title}{required && <b className="text-ochre-dark"> *</b>}</span>
      <input {...register(name, { required: required ? `${title} is required.` : false, ...(type === 'email' ? { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' } } : {}) })} type={type} min={min} max={max} placeholder={placeholder} aria-invalid={Boolean(fieldError)} className={`${input} ${fieldError ? 'border-red-600 focus:border-red-600' : ''}`} />
      {fieldError && <span role="alert" className="mt-1 block text-xs text-red-700">{String(fieldError.message || `${title} is required.`)}</span>}
    </label>;
  };

  const renderPhone = (name: string, title: string, required = false) => {
    const fieldError = (errors as any)[name];
    const registration = register(name, {
      required: required ? `${title} is required.` : false,
      validate: (value: string) => {
        if (!value) return required ? `${title} is required.` : true;
        if (isEthiopian) return /^\+251[79]\d{8}$/.test(value) || 'Enter +251 followed by exactly 9 digits (starting with 7 or 9).';
        return /^\+[1-9]\d{6,14}$/.test(value) || 'Enter a valid international number including its country code.';
      },
    });
    return <label className="block min-w-0" key={name}>
      <span className={label}>{title}{required && <b className="text-ochre-dark"> *</b>}</span>
      <input type="tel" inputMode="tel" autoComplete="tel" placeholder={isEthiopian ? '+2519XXXXXXXX' : '+country code'} {...registration}
        onChange={(event) => {
          let value = event.currentTarget.value;
          if (isEthiopian) {
            const digits = value.replace(/\D/g, '').replace(/^251/, '').slice(0, 9);
            value = `+251${digits}`;
          } else {
            value = value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '').slice(0, 16);
          }
          event.currentTarget.value = value;
          registration.onChange(event);
        }}
        aria-invalid={Boolean(fieldError)} className={`${input} ${fieldError ? 'border-red-600 focus:border-red-600' : ''}`} />
      {fieldError && <span role="alert" className="mt-1 block text-xs text-red-700">{String(fieldError.message)}</span>}
    </label>;
  };

  const renderSelect = (name: string, title: string, options: [string, string][], required = false) => {
    const fieldError = (errors as any)[name];
    return <label className="block min-w-0" key={name}><span className={label}>{title}{required && <b className="text-ochre-dark"> *</b>}</span>
      <select {...register(name, { required: required ? `${title} is required.` : false })} className={`${input} ${fieldError ? 'border-red-600' : ''}`} aria-invalid={Boolean(fieldError)}><option value="">{t('common.selectOption', 'Select an option')}</option>{options.map(([value, titleText]) => <option key={value} value={value}>{titleText}</option>)}</select>
      {fieldError && <span role="alert" className="mt-1 block text-xs text-red-700">{String(fieldError.message || `${title} is required.`)}</span>}</label>;
  };
  const renderTextArea = (name: string, title: string) => <label className="block min-w-0"><span className={label}>{title}</span><textarea {...register(name)} rows={3} className={`${input} resize-y`} /></label>;
  const renderChecks = (name: string, title: string, options: [string, string][]) => <fieldset className="space-y-2"><legend className={label}>{title}</legend><div className="grid gap-2 sm:grid-cols-2">{options.map(([value, text]) => <label key={value} className="flex items-start gap-2 border border-ink/15 p-3 text-sm text-ink/80 transition hover:border-ink/40"><input type="checkbox" value={value} {...register(name)} className="mt-0.5 accent-olive"/><span>{text}</span></label>)}</div></fieldset>;

  const renderFile = (name: string, title: string, required = false, multiple = false) => {
    const fieldError = (errors as any)[name];
    const files = watch(name) as FileList | undefined;
    return <div className="min-w-0" key={name}>
      <label className={`flex cursor-pointer flex-col gap-2 border border-dashed ${fieldError ? 'border-red-600 bg-red-50/70' : 'border-ink/35 bg-sand/60'} p-4 transition hover:border-ochre focus-within:border-ochre`}>
        <span className="flex items-center gap-2 text-sm font-semibold text-ink"><UploadCloud className="h-5 w-5 text-olive"/>{title}{required && <b className="text-ochre-dark"> *</b>}</span>
        <span className="text-xs text-ink/55">PDF, JPG, JPEG, PNG{multiple ? ' · Multiple files allowed' : ' · One file'}</span>
        <span className="flex items-center gap-2 break-all text-xs font-semibold text-olive"><FileText className="h-4 w-4 shrink-0"/>{files?.length ? Array.from(files).map((file) => file.name).join(', ') : tr('upload')}</span>
        <input type="file" accept=".pdf,.jpg,.jpeg,.png" multiple={multiple}
          {...register(name, { validate: required ? () => {
            const element = document.querySelector(`input[name="${name}"]`) as HTMLInputElement | null;
            return Boolean(element?.files && element.files.length > 0) || `${title} is required. Please choose a file.`;
          } : undefined })} className="sr-only" aria-invalid={Boolean(fieldError)} />
      </label>
      {fieldError && <p role="alert" className="mt-2 flex items-start gap-1 text-xs font-medium text-red-700"><AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0"/>{String(fieldError.message || `${title} is required. Please choose a file.`)}</p>}
    </div>;
  };

  const renderAddButton = (onClick: () => void, text: string) => <button type="button" onClick={onClick} className="inline-flex items-center gap-2 border border-ink/30 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-ink hover:bg-sand"><Plus className="h-4 w-4"/>{text}</button>;
  const renderRemove = (onClick: () => void) => <button type="button" onClick={onClick} className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-900"><Trash2 className="h-3.5 w-3.5"/>Remove</button>;

  const onSubmit = async (values: Record<string, any>) => {
    setBusy(true); setError('');
    const formElement = document.getElementById('official-ohpea-form') as HTMLFormElement | null;
    const payload = new FormData();
    if (formElement) {
      const formData = new FormData(formElement);
      formData.forEach((value, key) => payload.append(key, value));
    }
    const languageCode = ['en', 'om', 'am', 'ar', 'fr'].includes(language) ? language : 'en';
    const toJsonSafe = (value: unknown): unknown => {
      if (typeof File !== 'undefined' && value instanceof File) return undefined;
      if (typeof FileList !== 'undefined' && value instanceof FileList) return undefined;
      if (Array.isArray(value)) return value.map(toJsonSafe).filter((item) => item !== undefined);
      if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, toJsonSafe(item)]).filter(([, item]) => item !== undefined));
      return value;
    };
    const officialData = toJsonSafe({
      ...values, preferredLanguage: languageCode, regionId: values.region || '', region: values.region || '',
      idType: values.idType || 'fayda', idNumber: values.nationalId || '',
      educationRecords: values.education || [], certificationRecords: values.certifications || [], experienceRecords: values.experience || [],
      languageProficiency: { selectedLanguages: values.languagesKnown || [], other: values.otherLanguage || '' },
      paymentMethods: values.paymentMethod ? [values.paymentMethod] : [],
      registrationFee: selectedFee?.registration ?? 0, annualSubscription: selectedFee?.annual ?? 0,
      totalDueUponJoining: selectedFee ? selectedFee.registration + selectedFee.annual : 0,
    });
    payload.set('preferredLanguage', languageCode);
    payload.set('fullName', values.fullName || '');
    payload.set('email', values.email || '');
    payload.set('phone', values.phone || '');
    payload.set('idType', values.idType || 'fayda');
    payload.set('idNumber', values.nationalId || '');
    payload.set('gender', String(values.gender || '').toLowerCase());
    payload.set('membershipCategory', values.membershipCategory || '');
    payload.set('regionId', values.region || '');
    payload.set('region', values.region || '');
    payload.set('organizationName', values.organization || '');
    payload.set('town', values.cityTown || '');
    payload.set('consent', values.declaration && values.membershipTermsAccepted ? 'true' : 'false');
    payload.set('officialFormData', JSON.stringify(officialData));
    try { await api.submitRegistration(payload); setDone(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    catch (e) { setError(e instanceof ApiError ? e.message : e instanceof Error ? e.message : 'Unable to submit application.'); }
    finally { setBusy(false); }
  };

  const fieldsByStep: Record<number, string[]> = {
    0: ['membershipCategory','fullName','gender','dateOfBirth','nationality','nationalId','idType','phone','secondaryPhone','email','region','zoneSubCity','woreda','cityTown','emergencyContactName','emergencyRelationship','emergencyContactPhone','alternateEmergencyPhone'],
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [],
    7: ['membershipCategory','paymentMethod','paymentInformationConfirmed','membershipTermsAccepted'],
    8: ['idDocument','cvCompanyProfile','applicantFullName','applicantSignature','declarationDate','declaration'],
  };
  const goNext = async () => {
    setStepValidationError('');
    const ok = await trigger(fieldsByStep[step] || [], { shouldFocus: true });
    if (!ok) {
      setStepValidationError('Please correct the highlighted fields in this section before continuing.');
      window.setTimeout(() => document.querySelector('[aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
      return;
    }
    setStep((current) => Math.min(8, current + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goBack = () => { setStepValidationError(''); setStep((current) => Math.max(0, current - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return <EditorialShell><main id="main" dir={isRtl ? 'rtl' : 'ltr'}>
    <EditorialPageHero image={photo(SLOT.registerHero)} imageClass="object-[50%_35%]" title={t('register.title')} subtitle={t('register.subtitle')} crumbs={[{ label: t('nav.membership'), to: '/membership' }, { label: tr('official') }]} />
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
      {done ? <div role="status" className="border border-ink/15 bg-sand/60 p-12 text-center"><CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-olive"/><h2 className="font-display text-4xl italic text-olive">{tr('success')}</h2><p className="mx-auto mt-3 max-w-md text-ink/70">{tr('successText')}</p></div> : <div>
        <div className="mb-10 grid gap-6 border-b border-ink/15 pb-10 md:grid-cols-12"><div className="md:col-span-8"><p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ochre">OHPEA</p><h2 className="font-display text-4xl leading-[1.08] md:text-5xl">{tr('official')}</h2><p className="mt-4 font-display text-xl italic text-ink/70 md:text-2xl">{tr('tagline')}</p></div><p className="text-sm leading-relaxed text-ink/65 md:col-span-4 md:pt-2">{tr('intro')}</p></div>
        <form id="official-ohpea-form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
          <div className="space-y-3 border-b border-ink/15 pb-7">
            <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink/60"><span>Step {step + 1} of 9 · {stepTitles[step]}</span><span>{Math.round(((step + 1) / 9) * 100)}%</span></div>
            <div className="h-2 overflow-hidden bg-sand"><div className="h-full bg-ochre transition-all duration-300" style={{ width: `${((step + 1) / 9) * 100}%` }}/></div>
            <div className="grid grid-cols-9 gap-1" aria-label="Registration progress">{stepTitles.map((title, index) => <div key={title} title={title} className={`h-1 ${index <= step ? 'bg-olive' : 'bg-ink/10'}`}/>)}</div>
          </div>

          {step === 0 && <section className="space-y-8">
            <div className="space-y-4"><h2 className={sectionTitle}>1. Membership Category & Personal Information</h2><p className="text-sm text-ink/65">{tr('categoryHelp')}</p>
              <div className="grid gap-3 sm:grid-cols-2">{categories.map(([value, title]) => <label key={value} className={`flex cursor-pointer items-start gap-3 border p-4 text-sm transition ${selectedCategory === value ? 'border-olive bg-sand/70' : 'border-ink/15 hover:border-ink/40'}`}><input type="radio" value={value} {...register('membershipCategory', { required: 'Please select a membership category.' })} className="mt-1 accent-olive"/><span className="font-semibold text-ink">{title}</span></label>)}</div>
              {(errors as any).membershipCategory && <p role="alert" className="text-xs text-red-700">Please select a membership category.</p>}
            </div>
            <div className="space-y-5 border-t border-ink/15 pt-7"><h3 className="font-display text-2xl text-ink">2. Personal Information</h3>
              {regionsLoading && <p className="text-xs text-ink/55">Loading regions…</p>}{regionsError && <p role="alert" className="text-xs text-ochre-dark">{regionsError}</p>}
              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {renderField('fullName', tr('fullName'), { required: true })}
                {renderSelect('gender', tr('gender'), [['Male',tr('male')],['Female',tr('female')]], true)}
                {renderField('dateOfBirth', tr('dob'), { type: 'date' })}
                {renderField('nationality', tr('nationality'))}
                {renderField('nationalId', tr('nationalId'), { required: true })}
                {renderSelect('idType', tr('idType'), [['fayda','Fayda ID'],['passport','Passport'],['kebele','Kebele ID'],['driver','Driver License']])}
                {renderPhone('phone', tr('phone'), true)}{renderPhone('secondaryPhone', tr('secondaryPhone'))}
                {renderField('email', tr('email'), { type: 'email', required: true })}
                {renderSelect('region', tr('region'), regionOptions, true)}
                {renderField('zoneSubCity', tr('zone'))}{renderField('woreda', tr('woreda'))}{renderField('cityTown', tr('city'))}
                {renderField('emergencyContactName', tr('emergencyName'))}{renderField('emergencyRelationship', tr('relationship'))}
                {renderPhone('emergencyContactPhone', tr('emergencyPhone'))}{renderPhone('alternateEmergencyPhone', tr('alternatePhone'))}
              </div>
            </div>
          </section>}

          {step === 1 && <section className="space-y-6"><h2 className={sectionTitle}>3. Current Employment & Business Status</h2><div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {renderSelect('employmentStatus', tr('employment'), [['Employed',tr('employed')],['Self-Employed',tr('selfEmployed')],['Freelancer',tr('freelancer')],['Job Seeker',tr('jobSeeker')]])}
            {renderField('organization', tr('organization'))}{renderField('jobTitle', tr('jobTitle'))}{renderField('workplaceLocation', tr('workplace'))}{renderField('yearsInCurrentRole', tr('yearsRole'), { type: 'number', min: '0' })}{renderField('businessTin', tr('tin'))}{renderField('yearEstablishedEmployees', tr('established'))}
          </div>{renderChecks('industrySubSectors', tr('industry'), industries)}</section>}

          {step === 2 && <section className="space-y-6"><h2 className={sectionTitle}>4. Education</h2><p className="text-sm text-ink/60">Add only the education records you want to include. You can leave this section empty.</p>
            <div className="space-y-4">{educationArray.fields.map((field, index) => <div key={field.id} className={`${card} space-y-4`}><div className="flex items-center justify-between"><h3 className="font-semibold text-ink">Education {index + 1}</h3>{renderRemove(() => educationArray.remove(index))}</div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{renderField(`education.${index}.qualification`, tr('qualification'))}{renderField(`education.${index}.field`, tr('field'))}{renderField(`education.${index}.institution`, tr('institution'))}{renderField(`education.${index}.country`, tr('country'))}{renderField(`education.${index}.graduation`, tr('graduation'), { type: 'number', min: '1900', max: String(new Date().getFullYear()) })}</div></div>)}</div>
            {renderAddButton(() => educationArray.append({ qualification: '', field: '', institution: '', country: '', graduation: '' }), 'Add Education')}
          </section>}

          {step === 3 && <section className="space-y-6"><h2 className={sectionTitle}>5. Professional Certifications</h2><p className="text-sm text-ink/60">Add certifications or professional licences where applicable.</p>
            <div className="space-y-4">{certificationArray.fields.map((field, index) => <div key={field.id} className={`${card} space-y-4`}><div className="flex items-center justify-between"><h3 className="font-semibold text-ink">Certification {index + 1}</h3>{renderRemove(() => certificationArray.remove(index))}</div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{renderField(`certifications.${index}.name`, tr('certification'))}{renderField(`certifications.${index}.issuer`, tr('issuer'))}{renderField(`certifications.${index}.issueDate`, tr('issueDate'), { type: 'date' })}{renderField(`certifications.${index}.expiryDate`, tr('expiryDate'), { type: 'date' })}</div></div>)}</div>
            {renderAddButton(() => certificationArray.append({ name: '', issuer: '', issueDate: '', expiryDate: '' }), 'Add Certification')}
          </section>}

          {step === 4 && <section className="space-y-6"><h2 className={sectionTitle}>6. Employment History</h2><p className="text-sm text-ink/60">Add your previous and current employment records. Use the end-date option only when the role has ended.</p>
            <div className="space-y-4">{experienceArray.fields.map((field, index) => <div key={field.id} className={`${card} space-y-4`}><div className="flex items-center justify-between"><h3 className="font-semibold text-ink">Work Experience {index + 1}</h3>{renderRemove(() => experienceArray.remove(index))}</div><div className="grid gap-4 sm:grid-cols-2">{renderField(`experience.${index}.organization`, tr('experienceOrg'))}{renderField(`experience.${index}.jobTitle`, tr('jobTitle'))}{renderField(`experience.${index}.responsibilities`, tr('responsibilities'))}{renderField(`experience.${index}.startDate`, 'Employment Start Date', { type: 'date' })}{renderField(`experience.${index}.endDate`, 'Employment End Date', { type: 'date' })}<label className="flex items-center gap-2 text-sm text-ink/75"><input type="checkbox" {...register(`experience.${index}.currentlyWorking`)} className="accent-olive" onChange={(event) => { setValue(`experience.${index}.currentlyWorking`, event.currentTarget.checked); if (event.currentTarget.checked) setValue(`experience.${index}.endDate`, ''); }}/><span>Currently working here</span></label></div></div>)}</div>
            {renderAddButton(() => experienceArray.append({ organization: '', jobTitle: '', responsibilities: '', startDate: '', endDate: '', currentlyWorking: false }), 'Add Work Experience')}
            <div className="max-w-sm">{renderField('totalExperienceYears', tr('totalYears'), { type: 'number', min: '0' })}</div>
          </section>}

          {step === 5 && <section className="space-y-6"><h2 className={sectionTitle}>7. Languages & Skills</h2><p className="text-sm text-ink/60">Select all languages you speak. No manual language entry is required.</p>{renderChecks('languagesKnown', 'Languages you speak', languages)}
            {renderTextArea('technicalSkills', tr('technical'))}{renderTextArea('coreSkills', tr('core'))}
          </section>}

          {step === 6 && <section className="space-y-6"><h2 className={sectionTitle}>8. Areas of Expertise & Association Interests</h2>{renderChecks('areasOfExpertise', tr('expertise'), expertise)}{renderChecks('areasOfInterest', tr('interests'), interests)}</section>}

          {step === 7 && <section className="space-y-7"><h2 className={sectionTitle}>9. Membership & Payment Selection</h2>
            <div className="space-y-3"><h3 className="font-display text-2xl text-ink">Choose Your Membership Category</h3><p className="text-sm text-ink/60">Select one category. Your fees are calculated automatically and cannot be edited.</p>
              <div className="grid gap-3 md:grid-cols-2">{feeOptions.map((fee) => <label key={fee.value} className={`flex cursor-pointer gap-3 border p-4 transition ${selectedCategory === fee.value ? 'border-olive bg-sand/70 ring-1 ring-olive/30' : 'border-ink/15 hover:border-ink/40'}`}><input type="radio" value={fee.value} {...register('membershipCategory', { required: 'Please select a membership category.' })} className="mt-1 accent-olive"/><span className="min-w-0 flex-1"><span className="block font-semibold text-ink">{fee.title}</span><span className="mt-1 block text-xs text-ink/65">Registration: {money(fee.registration)} · Annual: {money(fee.annual)}</span></span></label>)}</div>
              {(errors as any).membershipCategory && <p role="alert" className="text-xs text-red-700">Please select a membership category.</p>}
            </div>
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-3 border border-ink/15 bg-sand/40 p-5"><h3 className="font-display text-2xl text-ink">Your Payment Breakdown</h3>{selectedFee ? <><div className="flex justify-between gap-3 border-b border-ink/10 py-2 text-sm"><span className="text-ink/65">One-time registration fee</span><strong>{money(selectedFee.registration)}</strong></div><div className="flex justify-between gap-3 border-b border-ink/10 py-2 text-sm"><span className="text-ink/65">Annual subscription</span><strong>{money(selectedFee.annual)}</strong></div><div className="pt-2"><p className="text-xs font-semibold uppercase tracking-wide text-ink/55">Total due upon joining</p><p className="font-display text-4xl text-olive">{money(selectedFee.registration + selectedFee.annual)}</p></div></> : <p className="text-sm text-ink/60">Choose a membership category to see your payment breakdown.</p>}</div>
              <div className="space-y-3 border border-ink/15 p-5"><h3 className="font-display text-xl text-ink">Payment method</h3><p className="text-xs text-ink/60">Choose one payment method.</p>{paymentMethods.map((method) => <label key={method} className="flex cursor-pointer items-center gap-2 border-b border-ink/10 py-2 text-sm"><input type="radio" value={method} {...register('paymentMethod', { required: 'Please select a payment method.' })} className="accent-olive"/><span>{method}</span></label>)}{(errors as any).paymentMethod && <p role="alert" className="text-xs text-red-700">Please select a payment method.</p>}</div>
            </div>
            <div className="space-y-3"><h3 className="font-display text-2xl text-ink">Official Payment Instructions</h3><p className="text-sm text-ink/65">Use only payment account details officially confirmed by OHPEA. Verified account numbers and merchant IDs have not been supplied in this website source, so they are intentionally not invented here.</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{paymentMethods.map((method) => <div key={method} className="border border-ink/15 p-3"><p className="text-sm font-semibold text-ink">{method}</p><p className="mt-1 text-xs text-ink/55">Account / merchant details: Confirm with OHPEA Secretariat</p></div>)}</div></div>
            <div className="grid gap-4 sm:grid-cols-2">{renderField('transactionReference', 'Payment reference / transaction number')}{renderField('paymentDate', 'Payment date', { type: 'date' })}{renderField('amountPaid', 'Amount paid (ETB)', { type: 'number', min: '0' })}</div>
            <label className="flex items-start gap-3 border border-ink/15 p-4 text-sm text-ink/75"><input type="checkbox" {...register('paymentInformationConfirmed', { required: 'Please confirm that your payment information is correct.' })} className="mt-1 accent-olive"/><span>I confirm that the payment information provided is correct.</span></label>
            {(errors as any).paymentInformationConfirmed && <p role="alert" className="text-xs text-red-700">Please confirm your payment information.</p>}
            <label className="flex items-start gap-3 border border-ink/15 p-4 text-sm text-ink/75"><input type="checkbox" {...register('membershipTermsAccepted', { required: 'Please acknowledge the membership fee and annual subscription terms.' })} className="mt-1 accent-olive"/><span>I acknowledge the membership fee and annual subscription terms, including the one-time registration fee and annual subscription shown above.</span></label>
            {(errors as any).membershipTermsAccepted && <p role="alert" className="text-xs text-red-700">Please acknowledge the membership fee and annual subscription terms.</p>}
          </section>}

          {step === 8 && <section className="space-y-8"><div className="space-y-5"><h2 className={sectionTitle}>10. Supporting Documents</h2><p className="text-sm text-ink/65">Upload clear copies of the required documents. PDF, JPG and PNG files are accepted. The passport-size photo is optional; the two documents marked * are required.</p><div className="grid gap-3 md:grid-cols-2">{renderFile('passportPhoto', tr('photo'))}{renderFile('idDocument', tr('idCopy'), true)}{renderFile('cvCompanyProfile', tr('cv'), true)}{renderFile('academicCertificates', tr('academicDocs'), false, true)}{renderFile('professionalLicensesBusinessRegistration', tr('licenses'), false, true)}{renderFile('paymentProof', tr('paymentProof'))}</div></div>
            <div className="space-y-5 border-t border-ink/15 pt-7"><h2 className={sectionTitle}>11. Declaration & Agreement</h2><p className="bg-sand/60 p-5 text-sm leading-7 text-ink/75">{tr('declarationText')}</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{renderField('applicantFullName', tr('applicantName'), { required: true })}{renderField('applicantSignature', tr('signature'), { required: true })}{renderField('declarationDate', tr('date'), { type: 'date', required: true })}</div><label className="flex items-start gap-3 border border-ink/15 p-4 text-sm text-ink/75"><input type="checkbox" {...register('declaration', { required: 'Please accept the declaration to submit your application.' })} className="mt-1 accent-olive"/><span>{tr('declarationText')}</span></label>{(errors as any).declaration && <p role="alert" className="text-xs text-red-700">Please accept the declaration before submitting.</p>}</div>
          </section>}

          {stepValidationError && <div role="alert" aria-live="polite" className="flex items-start gap-2 border border-red-300 bg-red-50 p-4 text-sm text-red-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0"/>{stepValidationError}</div>}
          {error && <div role="alert" className="flex items-start gap-2 border border-ochre-dark/60 bg-sand p-4 text-sm text-ochre-dark"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0"/>{error}</div>}
          <div className="flex flex-col-reverse gap-4 border-t border-ink/15 pt-7 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-ink/55">OHPEA · Official Membership Registration</p><div className="flex justify-end gap-3">{step > 0 && <button type="button" onClick={goBack} className="inline-flex items-center gap-2 border border-ink/30 px-5 py-3 text-sm font-semibold text-ink transition hover:bg-sand"><ChevronLeft className="h-4 w-4"/>Previous</button>}{step < 8 ? <button type="button" onClick={goNext} className="inline-flex items-center gap-2 bg-olive px-7 py-3 text-sm font-semibold text-white transition hover:bg-olive/90">Next<ChevronRight className="h-4 w-4"/></button> : <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-2 border border-ink/80 bg-ink px-8 py-3 text-sm font-semibold text-white transition hover:bg-olive disabled:opacity-60">{busy ? tr('submitting') : tr('submit')}<CheckCircle2 className="h-4 w-4"/></button>}</div></div>
        </form>
      </div>}
    </div>
  </main></EditorialShell>;
};
