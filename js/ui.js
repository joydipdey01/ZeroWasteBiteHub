/* ZeroWasteBite UI layer: language switcher (English / Hindi / Bengali), password eye, button ripple, animated theme change. */
(() => {
'use strict';
const KEY = 'zwb-lang', LANGS = { en: 'English', hi: 'हिन्दी', bn: 'বাংলা' };
const R = [
['Welcome back','वापसी पर स्वागत है','আবার স্বাগতম'],
['Log in to list, find and track surplus food.','अतिरिक्त भोजन सूचीबद्ध करने, खोजने और ट्रैक करने के लिए लॉग इन करें।','বাড়তি খাবার তালিকাভুক্ত করতে, খুঁজতে ও ট্র্যাক করতে লগ ইন করুন।'],
['Email or mobile number','ईमेल या मोबाइल नंबर','ইমেইল বা মোবাইল নম্বর'],
['Password','पासवर्ड','পাসওয়ার্ড'],
['Forgot password?','पासवर्ड भूल गए?','পাসওয়ার্ড ভুলে গেছেন?'],
['Log in','लॉग इन','লগ ইন'],
['New here?','नए हैं?','নতুন এসেছেন?'],
['Create an account','खाता बनाएँ','অ্যাকাউন্ট খুলুন'],
['Create your account','अपना खाता बनाएँ','আপনার অ্যাকাউন্ট খুলুন'],
['Join as a supplier, NGO or buyer. It takes a minute.','आपूर्तिकर्ता, एनजीओ या खरीदार के रूप में जुड़ें। बस एक मिनट लगता है।','সরবরাহকারী, এনজিও বা ক্রেতা হিসেবে যোগ দিন। মাত্র এক মিনিট লাগে।'],
['I am joining as','मैं इस रूप में जुड़ रहा/रही हूँ','আমি যোগ দিচ্ছি'],
['Food supplier','खाद्य आपूर्तिकर्ता','খাদ্য সরবরাহকারী'],
['Restaurant, cafe, food vendor or event organiser','रेस्तरां, कैफ़े, खाद्य विक्रेता या कार्यक्रम आयोजक','রেস্তোরাঁ, ক্যাফে, খাবার বিক্রেতা বা অনুষ্ঠান আয়োজক'],
['NGO or volunteer','एनजीओ या स्वयंसेवक','এনজিও বা স্বেচ্ছাসেবক'],
['Collect and distribute free food','मुफ़्त भोजन एकत्र करें और बाँटें','বিনামূল্যের খাবার সংগ্রহ ও বিতরণ করুন'],
['Buyer','खरीदार','ক্রেতা'],
['Reserve discounted meals nearby','पास के छूट वाले भोजन आरक्षित करें','কাছাকাছি ছাড়ের খাবার সংরক্ষণ করুন'],
['Full name','पूरा नाम','পুরো নাম'],
['Business, stall or event name','व्यवसाय, स्टॉल या कार्यक्रम का नाम','ব্যবসা, স্টল বা অনুষ্ঠানের নাম'],
['Organisation name','संगठन का नाम','সংগঠনের নাম'],
['Sign up with','इससे साइन अप करें','যা দিয়ে সাইন আপ করবেন'],
['Email','ईमेल','ইমেইল'],
['Mobile number','मोबाइल नंबर','মোবাইল নম্বর'],
['Email address','ईमेल पता','ইমেইল ঠিকানা'],
['Mobile number (optional)','मोबाइल नंबर (वैकल्पिक)','মোবাইল নম্বর (ঐচ্ছিক)'],
['Confirm password','पासवर्ड की पुष्टि करें','পাসওয়ার্ড নিশ্চিত করুন'],
['Create account','खाता बनाएँ','অ্যাকাউন্ট খুলুন'],
['Already registered?','पहले से पंजीकृत हैं?','আগেই নিবন্ধিত?'],
['I agree to the','मैं इनसे सहमत हूँ:','আমি সম্মত:'],
['Terms of Use','उपयोग की शर्तें','ব্যবহারের শর্তাবলি'],
['and','और','এবং'],
['Privacy Policy','गोपनीयता नीति','গোপনীয়তা নীতি'],
['Cookie Policy','कुकी नीति','কুকি নীতি'],
['Contact','संपर्क','যোগাযোগ'],
['Enter your code','अपना कोड दर्ज करें','আপনার কোড লিখুন'],
['We sent a verification code to','हमने सत्यापन कोड भेजा है:','আমরা যাচাইকরণ কোড পাঠিয়েছি:'],
['Verification code','सत्यापन कोड','যাচাইকরণ কোড'],
['Verify and continue','सत्यापित करें और आगे बढ़ें','যাচাই করে এগিয়ে যান'],
['No code?','कोड नहीं मिला?','কোড পাননি?'],
['Send again','फिर से भेजें','আবার পাঠান'],
['Reset your password','पासवर्ड रीसेट करें','পাসওয়ার্ড রিসেট করুন'],
['Enter the email or mobile number on your account. We will send a one-time code.','अपने खाते का ईमेल या मोबाइल नंबर दर्ज करें। हम एक वन-टाइम कोड भेजेंगे।','আপনার অ্যাকাউন্টের ইমেইল বা মোবাইল নম্বর লিখুন। আমরা একটি ওয়ান-টাইম কোড পাঠাব।'],
['Send code','कोड भेजें','কোড পাঠান'],
['Back to log in','लॉग इन पर वापस','লগ ইনে ফিরুন'],
['Set a new password','नया पासवर्ड सेट करें','নতুন পাসওয়ার্ড সেট করুন'],
['One-time code','वन-टाइम कोड','ওয়ান-টাইম কোড'],
['New password','नया पासवर्ड','নতুন পাসওয়ার্ড'],
['Confirm new password','नए पासवर्ड की पुष्टि करें','নতুন পাসওয়ার্ড নিশ্চিত করুন'],
['Update password','पासवर्ड अपडेट करें','পাসওয়ার্ড আপডেট করুন'],
['Good food should feed people, not bins.','अच्छा खाना लोगों का पेट भरे, कूड़ेदान का नहीं।','ভালো খাবার মানুষের পেটে যাক, ডাস্টবিনে নয়।'],
['Rescue food. Reduce waste. Make food affordable. Suppliers list surplus in seconds, nearby NGOs collect it free, or buyers reserve it at a discount, before it spoils.','खाना बचाएँ। बर्बादी घटाएँ। खाना सस्ता बनाएँ। आपूर्तिकर्ता सेकंडों में अतिरिक्त भोजन सूचीबद्ध करते हैं, पास के एनजीओ उसे मुफ़्त ले जाते हैं, या खरीदार खराब होने से पहले छूट पर आरक्षित कर लेते हैं।','খাবার বাঁচান। অপচয় কমান। খাবার সাশ্রয়ী করুন। সরবরাহকারীরা কয়েক সেকেন্ডে বাড়তি খাবার তালিকাভুক্ত করেন, কাছের এনজিও বিনামূল্যে তা সংগ্রহ করে, কিংবা ক্রেতারা নষ্ট হওয়ার আগেই ছাড়ে সংরক্ষণ করেন।'],
['meals shared','भोजन साझा किए','খাবার বিতরণ'],['people fed','लोगों को भोजन मिला','মানুষ খেয়েছেন'],['food saved','भोजन बचाया','খাবার বাঁচানো হয়েছে'],
['Please read and accept to use ZeroWasteBite. If you decline, the website will not open.','ZeroWasteBite का उपयोग करने के लिए कृपया पढ़ें और स्वीकार करें। अस्वीकार करने पर वेबसाइट नहीं खुलेगी।','ZeroWasteBite ব্যবহার করতে অনুগ্রহ করে পড়ে সম্মত হন। অসম্মত হলে ওয়েবসাইট খুলবে না।'],
['I accept and continue','स्वीकार करें और जारी रखें','মেনে নিয়ে এগিয়ে যান'],['Decline','अस्वीकार करें','অসম্মত'],
['Impact','प्रभाव','প্রভাব'],['List food','भोजन सूचीबद्ध करें','খাবার তালিকাভুক্ত করুন'],['My listings','मेरी सूचियाँ','আমার তালিকা'],['Orders','ऑर्डर','অর্ডার'],['Alerts','अलर्ट','অ্যালার্ট'],
['Food near you','आपके पास भोजन','আপনার কাছের খাবার'],['My orders','मेरे ऑर्डर','আমার অর্ডার'],['Available food','उपलब्ध भोजन','উপলব্ধ খাবার'],['My pickups','मेरे पिकअप','আমার পিকআপ'],
['Profile','प्रोफ़ाइल','প্রোফাইল'],['Log out','लॉग आउट','লগ আউট'],['Save changes','बदलाव सहेजें','পরিবর্তন সংরক্ষণ'],
['Delete account','खाता हटाएँ','অ্যাকাউন্ট মুছুন'],['Delete my account','मेरा खाता हटाएँ','আমার অ্যাকাউন্ট মুছুন'],
['Permanently removes your account, listings and alerts. You will need to confirm with your password.','आपका खाता, सूचियाँ और अलर्ट हमेशा के लिए हट जाएँगे। पुष्टि के लिए आपको अपना पासवर्ड देना होगा।','আপনার অ্যাকাউন্ট, তালিকা ও অ্যালার্ট স্থায়ীভাবে মুছে যাবে। নিশ্চিত করতে পাসওয়ার্ড দিতে হবে।'],
['Enter your password to permanently delete your account.','अपना खाता स्थायी रूप से हटाने के लिए पासवर्ड दर्ज करें।','অ্যাকাউন্ট স্থায়ীভাবে মুছতে পাসওয়ার্ড লিখুন।'],
['Enter the code we sent you to permanently delete your account.','खाता स्थायी रूप से हटाने के लिए हमारा भेजा कोड दर्ज करें।','অ্যাকাউন্ট স্থায়ীভাবে মুছতে আমাদের পাঠানো কোডটি লিখুন।'],
['Joydip Dey. All rights reserved.','Joydip Dey. सर्वाधिकार सुरक्षित।','Joydip Dey। সর্বস্বত্ব সংরক্ষিত।'],
['We use only essential browser storage (sign-in and theme). No ads or tracking.','हम केवल ज़रूरी ब्राउज़र स्टोरेज (साइन-इन और थीम) इस्तेमाल करते हैं। कोई विज्ञापन या ट्रैकिंग नहीं।','আমরা শুধু প্রয়োজনীয় ব্রাউজার স্টোরেজ (সাইন-ইন ও থিম) ব্যবহার করি। কোনো বিজ্ঞাপন বা ট্র্যাকিং নেই।'],
['OK','ठीक है','ঠিক আছে'],['Back','वापस','ফিরে যান'],['Cancel','रद्द करें','বাতিল'],['Dismiss','बंद करें','বন্ধ করুন'],['Language','भाषा','ভাষা'],
['Show password','पासवर्ड दिखाएँ','পাসওয়ার্ড দেখান'],['Hide password','पासवर्ड छिपाएँ','পাসওয়ার্ড লুকান'],
['Switch between day and night mode','दिन/रात मोड बदलें','দিন/রাত মোড পাল্টান'],
['Incorrect password.','गलत पासवर्ड।','ভুল পাসওয়ার্ড।'],['Incorrect email/mobile or password.','ईमेल/मोबाइल या पासवर्ड गलत है।','ইমেইল/মোবাইল বা পাসওয়ার্ড ভুল।'],
['Verification code sent.','सत्यापन कोड भेज दिया गया।','যাচাইকরণ কোড পাঠানো হয়েছে।'],['Your account was deleted.','आपका खाता हटा दिया गया।','আপনার অ্যাকাউন্ট মুছে ফেলা হয়েছে।'],
['Password updated. Log in with your new password.','पासवर्ड अपडेट हो गया। नए पासवर्ड से लॉग इन करें।','পাসওয়ার্ড আপডেট হয়েছে। নতুন পাসওয়ার্ড দিয়ে লগ ইন করুন।'],
['If the account exists, a code is on its way.','अगर खाता मौजूद है, तो कोड भेजा जा रहा है।','অ্যাকাউন্ট থাকলে একটি কোড পাঠানো হচ্ছে।']
];
const D = { hi: {}, bn: {} }; R.forEach(r => { D.hi[r[0]] = r[1]; D.bn[r[0]] = r[2]; });
(window.ZWB_ROWS || []).forEach(r => { if (!(r[0] in D.hi)) { D.hi[r[0]] = r[1]; D.bn[r[0]] = r[2]; } });

/* ---- rules for text that contains numbers, names or times (exact phrases live in D) ---- */
let lang = 'en'; try { lang = localStorage.getItem(KEY) || 'en'; } catch { } if (!LANGS[lang]) lang = 'en';
const MON = { hi: { Jan: 'जन॰', Feb: 'फ़र॰', Mar: 'मार्च', Apr: 'अप्रैल', May: 'मई', Jun: 'जून', Jul: 'जुला॰', Aug: 'अग॰', Sep: 'सित॰', Oct: 'अक्टू॰', Nov: 'नव॰', Dec: 'दिस॰' }, bn: { Jan: 'জানু', Feb: 'ফেব্রু', Mar: 'মার্চ', Apr: 'এপ্রিল', May: 'মে', Jun: 'জুন', Jul: 'জুলাই', Aug: 'আগস্ট', Sep: 'সেপ্টে', Oct: 'অক্টো', Nov: 'নভে', Dec: 'ডিসে' } };
const UNIT = { hi: { day: 'दिन', month: 'महीना', year: 'साल', days: 'दिन', months: 'महीने', years: 'साल' }, bn: { day: 'দিন', month: 'মাস', year: 'বছর', days: 'দিন', months: 'মাস', years: 'বছর' } };
/* each rule: [pattern, Hindi template, Bengali template]; $1, $2 are the captured numbers or names */
const RULES = [
  [/^(\d+)d (\d+)h left$/, '$1 दिन $2 घंटे बचे', '$1 দিন $2 ঘণ্টা বাকি'],
  [/^(\d+)h (\d+)m left$/, '$1 घंटे $2 मिनट बचे', '$1 ঘণ্টা $2 মিনিট বাকি'],
  [/^(\d+)m (\d+)s left$/, '$1 मिनट $2 सेकंड बचे', '$1 মিনিট $2 সেকেন্ড বাকি'],
  [/^just now$/, 'अभी-अभी', 'এইমাত্র'],
  [/^(\d+) min ago$/, '$1 मिनट पहले', '$1 মিনিট আগে'],
  [/^(\d+) h ago$/, '$1 घंटे पहले', '$1 ঘণ্টা আগে'],
  [/^(\d+) hours?$/, '$1 घंटे', '$1 ঘণ্টা'],
  [/^(\d+) stars?$/, '$1 स्टार', '$1 স্টার'],
  [/^(\d+) servings$/, '$1 सर्विंग', '$1 পরিবেশন'],
  [/^of (\d+) portions left$/, '$1 में से बचे पोर्शन', '$1 অংশের মধ্যে বাকি'],
  [/^people, ([\d.,]+) kg saved$/, 'लोगों तक, $1 किलो खाना बचा', 'মানুষের কাছে, $1 কেজি খাবার বাঁচানো হয়েছে'],
  [/^Average rating \((\d+)\)$/, 'औसत रेटिंग ($1)', 'গড় রেটিং ($1)'],
  [/^Bar chart of meals per (day|month|year)$/, null, null],
  [/^· you receive (₹[\d.,]+) after a (₹[\d.,]+) service fee$/, '· सर्विस शुल्क $2 घटाकर आपको $1 मिलेंगे', '· $2 সার্ভিস ফি বাদে আপনি পাবেন $1'],
  [/^(₹[\d,]+)\/mo$/, '$1/माह', '$1/মাস'],
  [/^Buyer: (.+)$/, 'खरीदार: $1', 'ক্রেতা: $1'],
  [/^Discounted listings appear to nearby buyers\. (\d+)% service fee on each sale\.$/, 'छूट वाली लिस्टिंग आस-पास के खरीदारों को दिखती हैं। हर बिक्री पर $1% सर्विस शुल्क।', 'ছাড়ের তালিকা কাছের ক্রেতাদের দেখানো হয়। প্রতিটি বিক্রিতে $1% সার্ভিস ফি।'],
  [/^Leave blank and we estimate ([\d.]+) kg per serving\.$/, 'खाली छोड़ें तो हम प्रति सर्विंग $1 किलो मान लेंगे।', 'ফাঁকা রাখলে আমরা প্রতি পরিবেশনে $1 কেজি ধরে নেব।'],
  [/^= the weight the donor entered, or ([\d.]+) kg per serving if left blank\.$/, '= दाता का डाला हुआ वज़न, या खाली छोड़ने पर प्रति सर्विंग $1 किलो।', '= দাতার দেওয়া ওজন, ফাঁকা থাকলে প্রতি পরিবেশনে $1 কেজি।'],
  [/^= food saved × ([\d.]+) kg CO2e per kg\. This is an estimate, not a measurement\.$/, '= बचाया खाना × $1 किलो CO2e प्रति किलो। यह अनुमान है, माप नहीं।', '= বাঁচানো খাবার × প্রতি কেজিতে $1 কেজি CO2e। এটি আনুমানিক, সঠিক পরিমাপ নয়।'],
  [/^= sale value minus the (\d+)% service fee\.$/, '= बिक्री मूल्य में से $1% सर्विस शुल्क घटाकर।', '= বিক্রয়মূল্য থেকে $1% সার্ভিস ফি বাদ দিয়ে।'],
  [/^Donations are always free for NGOs\. A (\d+)% service fee applies to discounted sales on every plan\.$/, 'NGO के लिए दान हमेशा मुफ़्त है। हर प्लान में छूट वाली बिक्री पर $1% सर्विस शुल्क लगता है।', 'NGO-দের জন্য দান সবসময় বিনামূল্যে। প্রতিটি প্ল্যানে ছাড়ের বিক্রিতে $1% সার্ভিস ফি প্রযোজ্য।'],
  [/^Thanks! Your (\d)-star rating was sent to the supplier\.$/, 'धन्यवाद! आपकी $1-स्टार रेटिंग सप्लायर को भेज दी गई।', 'ধন্যবাদ! আপনার $1-স্টার রেটিং সরবরাহকারীকে পাঠানো হয়েছে।'],
  [/^(.+) rated you (\d) stars?$/, '$1 ने आपको $2 स्टार दिए', '$1 আপনাকে $2 স্টার দিয়েছেন'],
  [/^(.+) changed their rating to (\d) stars?$/, '$1 ने अपनी रेटिंग बदलकर $2 स्टार की', '$1 তাঁর রেটিং বদলে $2 স্টার করেছেন'],
  [/^"(.*)" received (\d) out of 5\.$/, '"$1" को 5 में से $2 मिले।', '"$1" 5-এর মধ্যে $2 পেয়েছে।'],
  [/^(.+) reported your food$/, '$1 ने आपके खाने की रिपोर्ट की', '$1 আপনার খাবারের রিপোর্ট করেছেন'],
  [/^(.+) reported "(.*)"\. Our admin team will review it\. If the food is found to be spoiled you will get a final warning, and a repeat can lead to permanent removal from ZeroWasteBite\.$/, '$1 ने "$2" की रिपोर्ट की है। हमारी एडमिन टीम इसकी समीक्षा करेगी। खाना खराब पाया गया तो आपको अंतिम चेतावनी मिलेगी, और दोबारा होने पर ZeroWasteBite से हमेशा के लिए हटाया जा सकता है।', '$1 "$2" এর রিপোর্ট করেছেন। আমাদের অ্যাডমিন টিম এটি পর্যালোচনা করবে। খাবার নষ্ট প্রমাণিত হলে আপনি চূড়ান্ত সতর্কতা পাবেন, আর পুনরাবৃত্তি হলে ZeroWasteBite থেকে চিরতরে সরিয়ে দেওয়া হতে পারে।'],
  [/^(.+), (\d+) servings, (.+)$/, '$1, $2 सर्विंग, $3', '$1, $2 পরিবেশন, $3'],
  [/^(.+) will collect "(.*)"\.$/, '$1 "$2" लेने आएगा।', '$1 "$2" নিতে আসবে।'],
  [/^"(.*)" reached (\d+) people\. Thank you!$/, '"$1" $2 लोगों तक पहुँचा। धन्यवाद!', '"$1" $2 জনের কাছে পৌঁছেছে। ধন্যবাদ!'],
  [/^The donor cancelled "(.*)"\.$/, 'दाता ने "$1" रद्द कर दिया।', 'দাতা "$1" বাতিল করেছেন।'],
  [/^The supplier cancelled "(.*)"\.$/, 'सप्लायर ने "$1" रद्द कर दिया।', 'সরবরাহকারী "$1" বাতিল করেছেন।'],
  [/^(.+) reserved (\d+) x "(.*)"\.$/, '$1 ने "$3" के $2 पोर्शन आरक्षित किए।', '$1 "$3"-এর $2 অংশ সংরক্ষণ করেছেন।'],
  [/^Your order for "(.*)" was marked as picked up\. Enjoy your meal!$/, '"$1" के लिए आपका ऑर्डर ले लिया गया चिह्नित हुआ। भोजन का आनंद लें!', '"$1"-এর জন্য আপনার অর্ডার নেওয়া হয়েছে বলে চিহ্নিত হয়েছে। খাবার উপভোগ করুন!'],
  [/^An order for "(.*)" was cancelled\.$/, '"$1" का एक ऑर्डर रद्द कर दिया गया।', '"$1"-এর একটি অর্ডার বাতিল করা হয়েছে।'],
  [/^Our admin team confirmed that "(.*)" was spoiled\. Because you had already received a final warning, your ZeroWasteBite account has been permanently removed\.$/, 'हमारी एडमिन टीम ने पुष्टि की कि "$1" खराब था। आपको पहले ही अंतिम चेतावनी मिल चुकी थी, इसलिए आपका ZeroWasteBite खाता हमेशा के लिए हटा दिया गया है।', 'আমাদের অ্যাডমিন টিম নিশ্চিত করেছে যে "$1" নষ্ট ছিল। আপনি আগেই চূড়ান্ত সতর্কতা পেয়েছিলেন, তাই আপনার ZeroWasteBite অ্যাকাউন্ট চিরতরে সরিয়ে দেওয়া হয়েছে।'],
  [/^Our admin team reviewed the report on "(.*)" and confirmed the food was spoiled\. This is your last warning\. If you do this again, your account will be removed from ZeroWasteBite forever\.$/, 'हमारी एडमिन टीम ने "$1" की रिपोर्ट देखी और खाने के खराब होने की पुष्टि की। यह आपकी आखिरी चेतावनी है। दोबारा ऐसा हुआ तो आपका खाता ZeroWasteBite से हमेशा के लिए हटा दिया जाएगा।', 'আমাদের অ্যাডমিন টিম "$1"-এর রিপোর্ট দেখে খাবার নষ্ট হওয়ার বিষয়টি নিশ্চিত করেছে। এটি আপনার শেষ সতর্কতা। আবার এমন হলে আপনার অ্যাকাউন্ট ZeroWasteBite থেকে চিরতরে সরিয়ে দেওয়া হবে।'],
  [/^We reviewed your report on "(.*)" and confirmed the food was spoiled\. Action has been taken against the supplier\. Thank you for helping keep ZeroWasteBite safe\.$/, 'हमने "$1" पर आपकी रिपोर्ट देखी और खाने के खराब होने की पुष्टि की। सप्लायर के खिलाफ़ कार्रवाई की गई है। ZeroWasteBite को सुरक्षित रखने में मदद के लिए धन्यवाद।', 'আমরা "$1"-এর ওপর আপনার রিপোর্ট দেখে খাবার নষ্ট হওয়ার বিষয়টি নিশ্চিত করেছি। সরবরাহকারীর বিরুদ্ধে ব্যবস্থা নেওয়া হয়েছে। ZeroWasteBite-কে নিরাপদ রাখতে সাহায্য করার জন্য ধন্যবাদ।'],
  [/^Our admin team reviewed the report on "(.*)" and found it to be fake\. No action will be taken against you\. We are sorry for the trouble\.$/, 'हमारी एडमिन टीम ने "$1" की रिपोर्ट देखी और उसे झूठी पाया। आपके खिलाफ़ कोई कार्रवाई नहीं होगी। असुविधा के लिए खेद है।', 'আমাদের অ্যাডমিন টিম "$1"-এর রিপোর্ট দেখে সেটি মিথ্যা পেয়েছে। আপনার বিরুদ্ধে কোনো ব্যবস্থা নেওয়া হবে না। অসুবিধার জন্য আমরা দুঃখিত।'],
  [/^Your report on "(.*)" was found to be fake\. Because you had already been warned, your ZeroWasteBite account has been permanently removed\.$/, '"$1" पर आपकी रिपोर्ट झूठी पाई गई। आपको पहले ही चेतावनी मिल चुकी थी, इसलिए आपका ZeroWasteBite खाता हमेशा के लिए हटा दिया गया है।', '"$1"-এর ওপর আপনার রিপোর্ট মিথ্যা পাওয়া গেছে। আপনাকে আগেই সতর্ক করা হয়েছিল, তাই আপনার ZeroWasteBite অ্যাকাউন্ট চিরতরে সরিয়ে দেওয়া হয়েছে।'],
  [/^Our admin team reviewed your report on "(.*)" and found that it was not genuine\. If you submit a fake report once again, your account will be removed from ZeroWasteBite forever\.$/, 'हमारी एडमिन टीम ने "$1" पर आपकी रिपोर्ट देखी और पाया कि वह सही नहीं थी। आपने फिर झूठी रिपोर्ट की तो आपका खाता ZeroWasteBite से हमेशा के लिए हटा दिया जाएगा।', 'আমাদের অ্যাডমিন টিম "$1"-এর ওপর আপনার রিপোর্ট দেখে সেটি সত্য নয় বলে পেয়েছে। আবার মিথ্যা রিপোর্ট করলে আপনার অ্যাকাউন্ট ZeroWasteBite থেকে চিরতরে সরিয়ে দেওয়া হবে।']
];
const P2 = (h, b) => lang === 'hi' ? h : b;
function T(s) {
  const d = D[lang][s]; if (d !== undefined) return d;
  /* the optional admin note on an alert stays as the admin wrote it */
  let m = s.match(/^([\s\S]*?\.) Admin note: ([\s\S]*)$/); if (m) { const b = T(m[1]); if (b !== undefined) return b + ' ' + P2('एडमिन का नोट: ', 'অ্যাডমিনের নোট: ') + m[2]; }
  /* the service fee percentage is inserted into the Terms text */
  m = s.match(/^(.*currently )(\d+)(% of the sale value.*)$/); if (m) { const b = D[lang][m[1] + '{FEE}' + m[3]]; if (b !== undefined) return b.replace('{FEE}', m[2]); }
  /* "text · 5 min ago", "Title · 2 h ago" */
  if (s.includes(' · ')) { let hit = false; const parts = s.split(' · ').map(x => { const t = T(x); if (t !== undefined) hit = true; return t ?? x; }); if (hit) return parts.join(' · '); }
  for (const [re, h, b] of RULES) {
    if (!re.test(s)) continue;
    if (h === null) { const u = UNIT[lang][s.match(re)[1]]; return P2('प्रति ' + u + ' भोजन का बार चार्ट', 'খাবারের বার চার্ট, প্রতি ' + u); }
    return s.replace(re, lang === 'hi' ? h : b);
  }
  /* dates on the impact chart: "20 Dec", "Dec 26" */
  m = s.match(/^(\d{1,2} )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( \d{2})?$/); if (m) return (m[1] || '') + MON[lang][m[2]] + (m[3] || '');
  m = s.match(/^Meals per (day|month|year), last (\d+) (days|months|years)$/); if (m) return P2('प्रति ' + UNIT.hi[m[1]] + ' भोजन, पिछले ' + m[2] + ' ' + UNIT.hi[m[3]], 'প্রতি ' + UNIT.bn[m[1]] + ' খাবার, গত ' + m[2] + ' ' + UNIT.bn[m[3]]);
  m = s.match(/^(.+): (\d+) meals$/); if (m) return (T(m[1]) ?? m[1]) + ': ' + m[2] + P2(' भोजन', 'টি খাবার');
  m = s.match(/^From (.+?)( ·)?$/); if (m) { const n = T(m[1]) ?? m[1]; return P2(n + ' की ओर से', n + '-এর পক্ষ থেকে') + (m[2] || ''); }
  /* the "25 servings, 3 kg · 2.3 km away" and "5 of 10 left" lines on food cards */
  if (/\d+ servings|\d+ of \d+ left|km away/.test(s) && s.length < 90) {
    const out = s.replace(/(\d+) servings/, P2('$1 सर्विंग', '$1 পরিবেশন')).replace(/(\d+) of (\d+) left/, P2('$2 में से $1 बचे', '$2-এর মধ্যে $1 বাকি')).replace(/(<1|[\d.]+) km away/, P2('$1 किमी दूर', '$1 কিমি দূরে')).replace(/ kg\b/g, P2(' किलो', ' কেজি'));
    if (out !== s) return out;
  }
  /* toast made of an alert title and body: "Title. Body" */
  m = s.match(/^(.+?)\. ([\s\S]+)$/); if (m) { const a = D[lang][m[1]]; if (a !== undefined) return a + '। ' + (T(m[2]) ?? m[2]); }
}

/* ---- DOM translator: keeps the original English of every node so switching back and forth is lossless ---- */
const O = new WeakMap(), AO = new WeakMap(), ATTR = ['placeholder', 'aria-label', 'title'];
function run(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    if (n.parentElement && n.parentElement.closest('script,style,textarea')) continue;
    const o = O.has(n) ? O.get(n) : n.nodeValue, k = o.trim(); if (!k) continue;
    const t = lang === 'en' ? undefined : T(k);
    if (t !== undefined) { O.set(n, o); n.nodeValue = o.replace(k, () => t); } else if (O.has(n) && n.nodeValue !== o) n.nodeValue = o;
  }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
    const a0 = AO.get(el) || {};
    ATTR.forEach(a => { if (!el.hasAttribute(a)) return; const o = a in a0 ? a0[a] : el.getAttribute(a), t = lang === 'en' ? undefined : T(o); if (t !== undefined) { a0[a] = o; el.setAttribute(a, t); } else if (a in a0) el.setAttribute(a, a0[a]); });
    AO.set(el, a0);
  });
}

/* ---- language dropdown (button + list with a tick on the active language) ---- */
const ICON = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const inner = () => `<button type="button" class="langbtn" data-u="lang" aria-haspopup="listbox" aria-expanded="false" aria-label="Language">${ICON('<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>')}<span class="ln">${LANGS[lang]}</span>${ICON('<path d="m6 9 6 6 6-6"/>').replace('<svg', '<svg class="chev"')}</button><ul class="langmenu" role="listbox" hidden>${Object.keys(LANGS).map(k => `<li><button type="button" role="option" data-u="set" data-l="${k}" aria-selected="${k === lang}"><span>${LANGS[k]}</span>${k === lang ? ICON('<path d="m5 12.5 4.5 4.5L19 7.5"/>') : ''}</button></li>`).join('')}</ul>`;
const sync = () => document.querySelectorAll('.lang').forEach(e => { if (e.dataset.l !== lang) { e.dataset.l = lang; e.innerHTML = inner(); } });
const closeMenus = () => document.querySelectorAll('.langmenu').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', 'false'); });
function setLang(l) {
  lang = l; try { localStorage.setItem(KEY, l); } catch { }
  document.documentElement.lang = l; sync(); run(document.body);
}

/* ---- password eye ---- */
const EYE = ICON('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16"/>');
function eyes() {
  document.querySelectorAll('input[type=password]:not([data-eye])').forEach(i => {
    i.dataset.eye = '1'; const had = document.activeElement === i, w = document.createElement('span'), b = document.createElement('button');
    w.className = 'pw'; b.type = 'button'; b.className = 'pw-eye'; b.setAttribute('aria-label', 'Show password'); b.setAttribute('aria-pressed', 'false'); b.innerHTML = EYE;
    i.replaceWith(w); w.append(i, b); if (had) i.focus();
  });
}

/* ---- animated day/night change: a circle grows from the toggle button ---- */
function theme(el) {
  const r = document.documentElement, t = r.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => { r.dataset.theme = t; try { localStorage.setItem('zwb-theme', t); } catch { } };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  const b = el.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  r.classList.add('vt'); const vt = document.startViewTransition(apply);
  vt.ready.then(() => r.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] }, { duration: 700, easing: 'cubic-bezier(.22,.7,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => { });
  vt.finished.finally(() => r.classList.remove('vt'));
}

/* ---- events ---- */
document.addEventListener('click', e => {
  const eb = e.target.closest('.pw-eye');
  if (eb) { const i = eb.parentNode.querySelector('input'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; eb.setAttribute('aria-pressed', show); eb.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); AO.delete(eb); run(eb.parentNode); i.focus(); return; }
  const u = e.target.closest('[data-u]');
  if (u && u.dataset.u === 'lang') { const m = u.nextElementSibling, open = m.hidden; closeMenus(); m.hidden = !open; u.setAttribute('aria-expanded', String(open)); return; }
  if (u && u.dataset.u === 'set') { closeMenus(); setLang(u.dataset.l); return; }
  closeMenus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b || b.disabled) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, i = document.createElement('i');
  i.className = 'rip'; i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.append(i); i.addEventListener('animationend', () => i.remove());
});
new MutationObserver(ms => { eyes(); sync(); if (lang !== 'en') new Set(ms.map(m => m.target)).forEach(n => n.isConnected && run(n)); }).observe(document.body, { childList: true, subtree: true });
document.documentElement.lang = lang; eyes(); sync(); if (lang !== 'en') run(document.body);
window.ZWB_UI = { theme, setLang, get lang() { return lang; } };
})();
