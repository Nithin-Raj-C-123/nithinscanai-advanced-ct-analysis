
export type Language = 'en' | 'hi' | 'ta' | 'te' | 'ml';

export interface Translations {
  [key: string]: {
    [K in Language]: string;
  };
}

export const medicalTranslations: Translations = {
  appTitle: { en: 'NithinScanAI', hi: 'नितिनस्कैन एआई', ta: 'நிதின்ஸ்கேன் AI', te: 'నితిన్ స్కాన్ AI', ml: 'നിതിൻ സ്കാൻ AI' },
  riskHigh: { en: 'High Risk', hi: 'उच्च जोखिम', ta: 'அதிக ஆபத்து', te: 'అధిక ప్రమాదం', ml: 'ഉയർന്ന അപകടസാധ്യത' },
  riskMedium: { en: 'Medium Risk', hi: 'मध्यम जोखिम', ta: 'மிதமான ஆபத்து', te: 'మధ్యస్థ ప్రమాదం', ml: 'മിതമായ അപകടസാധ്യത' },
  riskLow: { en: 'Low Risk', hi: 'Low Risk', ta: 'குறைந்த ஆபத்து', te: 'తక్కువ ప్రమాదం', ml: 'കുറഞ്ഞ അപകടസാధ്യത' },
  diagnosis: { en: 'Diagnosis', hi: 'निदान', ta: 'நோய் கண்டறிதல்', te: 'రోగ నిర్ధారణ', ml: 'രോഗനിർണയം' },
  oncologyReport: { en: 'Oncology Report', hi: 'ओंकोलॉजी रिपोर्ट', ta: 'புற்றுநோயியல் அறிக்கை', te: 'ఆంకాలజీ నిवेదిక', ml: 'ഓങ്കോളജി റിപ്പോർട്ട്' },
  patientConsent: { en: 'Patient Consent', hi: 'रोगी की सहमति', ta: 'நோயாளி சம்மதம்', te: 'రోగి సమ్మతి', ml: 'രോഗിയുടെ സമ്മതം' },
  authorizedAccess: { en: 'Authorized Access', hi: 'अधिकृत पहुंच', ta: 'அங்கீகரிக்கப்பட்ட அணுகல்', te: 'అధీకృత ప్రాప్యత', ml: 'അംഗീകൃത ആക്സസ്' },
  aiVerdict: { en: 'AI Verdict', hi: 'एआई निर्णय', ta: 'AI தீர்ப்பு', te: 'AI తీర్పు', ml: 'AI విధి' },
  noduleSize: { en: 'Nodule Size', hi: 'गांठ का आकार', ta: 'முடிச்சு அளவு', te: 'నోడ్యూల్ పరిమాణం', ml: 'നോഡ്യൂൾ വലുപ്പം' },
  survivalRate: { en: 'Survival Rate', hi: 'जीवन रक्षा दर', ta: 'உயிர்வாழும் விகிதம்', te: 'మనుగడ రేటు', ml: 'അതിജീവന നിരക്ക്' },
  generateReport: { en: 'Generate Report', hi: 'रिपोर्ट तैयार करें', ta: 'அறிக்கையை உருவாக்கு', te: 'నివేదికను రూపొందించండి', ml: 'റിപ്പോർട്ട് തയ്യാറാക്കുക' }
};

export const getTranslation = (key: string, lang: Language) => {
  return medicalTranslations[key]?.[lang] || medicalTranslations[key]?.['en'] || key;
};
