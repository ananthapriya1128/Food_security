import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { LanguageContext } from './LanguageContext';
import type { Lang } from './LanguageContext';

const translations: Record<Lang, Record<string, string>> = {
  en: {
    Home: 'Home',
    Dashboard: 'Platform Dashboard',
    SignIn: 'Sign In (Farmer / Needy)',
    GetInvolved: 'Get Involved'
  },
  ta: {
    Home: 'முகப்பு',
    Dashboard: 'பலகை',
    SignIn: 'உள்நுழை (விவசாயி / தேவையாளர்)',
    GetInvolved: 'ஈடுபடு'
  },
  hi: {
    Home: 'होम',
    Dashboard: 'प्लेटफ़ॉर्म डैशबोर्ड',
    SignIn: 'साइन इन (किसान / ज़रूरतमंद)',
    GetInvolved: 'शामिल हों'
  }
};
// Auth page strings
['en','ta','hi'].forEach((l) => {
  const lang = l as Lang;
  const base = translations[lang];
  Object.assign(base, {
    AuthTitle: lang === 'en' ? 'Sign in to your account'
      : lang === 'ta' ? 'உங்கள் கணக்கில் உள்நுழைக'
      : 'अपने खाते में साइन इन करें',
    AuthToggleLogin: lang === 'en' ? 'sign in to existing account'
      : lang === 'ta' ? 'இருக்கும் கணக்கில் உள்நுழைக'
      : 'मौजूदा खाते में साइन इन करें',
    AuthToggleCreate: lang === 'en' ? 'create a new account'
      : lang === 'ta' ? 'புதிய கணக்கை உருவாக்கு'
      : 'नया खाता बनाएं',
    IAm: lang === 'en' ? 'I am a...' : lang === 'ta' ? 'நான்...' : 'मैं ... हूँ',
    Farmer: lang === 'en' ? 'Farmer' : lang === 'ta' ? 'விவசாயி' : 'किसान',
    Needy: lang === 'en' ? 'Needy / Beneficiary' : lang === 'ta' ? 'தேவையாளர்' : 'ज़रूरतमंद',
    NGO: lang === 'en' ? 'NGO' : lang === 'ta' ? 'என்ஜிஓ' : 'एनजीओ',
    SelectId: lang === 'en' ? 'Select Identity Document' : lang === 'ta' ? 'அடையாள ஆவணத்தைத் தேர்ந்தெடு' : 'पहचान दस्तावेज़ चुनें',
    AadharNumber: lang === 'en' ? 'Aadhar Number' : lang === 'ta' ? 'ஆதார் எண்' : 'आधार नंबर',
    PanCardNumber: lang === 'en' ? 'PAN Card Number' : lang === 'ta' ? 'பான் கார்டு எண்' : 'PAN कार्ड नंबर',
    RationCardNumber: lang === 'en' ? 'Ration Card Number' : lang === 'ta' ? 'ரேஷன் கார்டு எண்' : 'राशन कार्ड नंबर',
    FullName: lang === 'en' ? 'Full Name' : lang === 'ta' ? 'முழுப் பெயர்' : 'पूरा नाम',
    EnterFullName: lang === 'en' ? 'Enter your full name' : lang === 'ta' ? 'உங்கள் முழுப் பெயரை எழுதவும்' : 'अपना पूरा नाम लिखें',
    NGORegId: lang === 'en' ? 'NGO Registration ID' : lang === 'ta' ? 'என்ஜிஓ பதிவு ஐடி' : 'एनजीओ पंजीकरण आईडी',
    VerifyAgainst: lang === 'en' ? 'We verify this against the' : lang === 'ta' ? 'இதனை எதிராக சரிபார்க்கிறோம்' : 'हम इसे सत्यापित करते हैं',
    DB_UIDAI: lang === 'en' ? 'UIDAI' : lang === 'ta' ? 'UIDAI' : 'UIDAI',
    DB_ITD: lang === 'en' ? 'ITD' : lang === 'ta' ? 'ITD' : 'ITD',
    DB_PDS: lang === 'en' ? 'PDS' : lang === 'ta' ? 'PDS' : 'PDS',
    Password: lang === 'en' ? 'Password' : lang === 'ta' ? 'கடவுச்சொல்' : 'पासवर्ड',
    ConfirmPassword: lang === 'en' ? 'Confirm Password' : lang === 'ta' ? 'கடவுச்சொல் உறுதி' : 'पासवर्ड पुष्टि',
    VerifyingIdentity: lang === 'en' ? 'Verifying Identity...' : lang === 'ta' ? 'அடையாளம் சரிபார்க்கப்படுகிறது...' : 'पहचान सत्यापित हो रही है...',
    BtnSignIn: lang === 'en' ? 'Sign In' : lang === 'ta' ? 'உள்நுழை' : 'साइन इन',
    BtnCreate: lang === 'en' ? 'Create Account' : lang === 'ta' ? 'கணக்கை உருவாக்கு' : 'खाता बनाएं',
    SecuredBy: lang === 'en' ? 'Secured by Government API' : lang === 'ta' ? 'அரசு API மூலம் பாதுகாக்கப்பட்டது' : 'सरकारी API द्वारा सुरक्षित',
    UIDAIVerified: lang === 'en' ? 'UIDAI Verified' : lang === 'ta' ? 'UIDAI சரிபார்ப்பு' : 'UIDAI सत्यापित',
    InvalidAadharFormat: lang === 'en' ? 'Invalid Aadhar Number format.' : lang === 'ta' ? 'தவறான ஆதார் எண் வடிவம்.' : 'अमान्य आधार नंबर प्रारूप।',
    InvalidPanFormat: lang === 'en' ? 'Invalid PAN Card Number format.' : lang === 'ta' ? 'தவறான பான் கார்டு எண் வடிவம்.' : 'अमान्य PAN कार्ड नंबर प्रारूप।',
    InvalidRationFormat: lang === 'en' ? 'Invalid Ration Card Number format.' : lang === 'ta' ? 'தவறான ரேஷன் கார்டு எண் வடிவம்.' : 'अमान्य राशन कार्ड नंबर प्रारूप।',
    PasswordMismatch: lang === 'en' ? 'Passwords do not match.' : lang === 'ta' ? 'கடவுச்சொற்கள் பொருந்தவில்லை.' : 'पासवर्ड मेल नहीं खाते।',
    NameTooShort: lang === 'en' ? 'Name must be at least 3 characters.' : lang === 'ta' ? 'பெயர் குறைந்தபட்சம் 3 எழுத்துகள் இருக்க வேண்டும்.' : 'नाम कम से कम 3 अक्षरों का होना चाहिए।'
  });
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return (localStorage.getItem('lang') as Lang) || 'en'; } catch { return 'en'; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch { void 0; }
    window.dispatchEvent(new CustomEvent('lang-change', { detail: l }));
  };
  const t = useMemo(() => {
    return (key: string) => (translations[lang] && translations[lang][key]) || translations.en[key] || key;
  }, [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
