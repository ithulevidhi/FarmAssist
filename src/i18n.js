import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translations
const resources = {
    en: {
        translation: {
            "dashboard": "Dashboard",
            "storage": "My Storage",
            "marketplace": "Marketplace",
            "education": "Education",
            "crop_doctor": "Crop Doctor",
            "transactions": "Transactions",
            "logout": "Logout",
            "welcome": "Good Morning, Farmer",
            "status": "Status",
            "online": "Online",
            "disconnected": "Disconnected",
            "health": "Storage Health",
            "system_nominal": "All systems nominal",
            "avg_temp": "Avg Temperature",
            "avg_moisture": "Avg Moisture",
            "market_insights": "Smart Market Insights",
            "ai_powered": "AI Powered",
            "market_logistics": "Live Market Logistics",
            "my_farm": "My Farm",
            "best_price": "Best Price",
            "alerts": "Alerts & Actions",
            "view": "View",
            "connect_hardware": "Connect Hardware",
            "switch_lang": "मराठी",
            "refresh": "Refresh",
            "shelf_life": "Shelf Life",
            "days": "Days",
            "sell": "Sell",
            "sell_fast": "Sell Fast!",
            "listed": "Listed",
            "prevent_loss": "Recommended: Prevent Loss",
            "listing": "Listing..."
        }
    },
    mr: {
        translation: {
            "dashboard": "डॅशबोर्ड",
            "storage": "माझे गोदाम",
            "marketplace": "बाजारपेठ",
            "education": "शिक्षण",
            "crop_doctor": "पीक डॉक्टर",
            "transactions": "व्यवहार",
            "logout": "बाहेर पडा",
            "welcome": "सुप्रभात, शेतकरी दादा",
            "status": "स्थिती",
            "online": "ऑनलाइन",
            "disconnected": "डिस्कनेक्ट",
            "health": "गोदाम आरोग्य",
            "system_nominal": "सर्व यंत्रणा ठीक आहेत",
            "avg_temp": "सरासरी तापमान",
            "avg_moisture": "सरासरी आर्द्रता",
            "market_insights": "बाजार भाव अंदाज",
            "ai_powered": "AI समर्थित",
            "market_logistics": "बाजार नकाशा",
            "my_farm": "माझे शेत",
            "best_price": "उत्तम भाव",
            "alerts": "सूचना आणि कृती",
            "view": "पहा",
            "connect_hardware": "हार्डवेअर जोडा",
            "switch_lang": "English",
            "refresh": "रिफ्रेश",
            "shelf_life": "टिकण्याची क्षमता",
            "days": "दिवस",
            "sell": "विका",
            "sell_fast": "ताबडतोब विका",
            "listed": "विक्रीसाठी",
            "prevent_loss": "शिफारस: नुकसान टाळा",
            "listing": "लिस्ट करत आहे..."
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
