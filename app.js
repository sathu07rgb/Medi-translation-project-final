// ============================================================
// MediTranslate — app.js
// ============================================================

/* ===== Medicine Database ===== */
const MEDICINE_DB = {
    // Pain / Fever
    "paracetamol": {
        emoji: "🌡️", category: "Pain / Fever",
        use: "Used to relieve mild to moderate pain (headache, toothache, joint pain) and reduce fever.",
        side: "Rare at normal doses. Avoid alcohol. Do not exceed prescribed dose.",
        translations: {
            hi: { name: "पेरासिटामोल", use: "हल्के से मध्यम दर्द (सिरदर्द, दांत दर्द) से राहत और बुखार कम करने के लिए उपयोग किया जाता है।", instruction: "भोजन के बाद लें।" },
            kn: { name: "ಪ್ಯಾರಾಸಿಟಮಾಲ್", use: "ತಲೆನೋವು, ಹಲ್ಲು ನೋವು ಮತ್ತು ಜ್ವರ ಕಡಿಮೆ ಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ।", instruction: "ಊಟದ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "பாராசிட்டமால்", use: "தலைவலி, பல் வலி மற்றும் காய்ச்சலைக் குறைக்க பயன்படுகிறது.", instruction: "சாப்பிட்ட பிறகு எடுக்கவும்." },
            te: { name: "పారాసిటమాల్", use: "తలనొప్పి, పళ్ళ నొప్పి మరియు జ్వరం తగ్గించడానికి వాడతారు.", instruction: "భోజనం తర్వాత తీసుకోండి." }
        }
    },
    "ibuprofen": {
        emoji: "💊", category: "Pain / Anti-inflammatory",
        use: "Anti-inflammatory medicine for pain, swelling, and fever. Often used for arthritis and muscle pain.",
        side: "Take with food to avoid stomach irritation. Not for people with kidney problems.",
        translations: {
            hi: { name: "इबुप्रोफेन", use: "दर्द, सूजन और बुखार के लिए। गठिया और मांसपेशियों के दर्द में उपयोगी।", instruction: "खाने के साथ लें।" },
            kn: { name: "ಐಬುಪ್ರೊಫೇನ್", use: "ನೋವು, ಉರಿಯೂತ ಮತ್ತು ಜ್ವರಕ್ಕಾಗಿ. ಸಂಧಿವಾತ ಮತ್ತು ಸ್ನಾಯು ನೋವಿನಲ್ಲಿ ಉಪಯೋಗಿ.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "இப்யூபுரோஃபன்", use: "வலி, வீக்கம் மற்றும் காய்ச்சலுக்கு. கீல்வாதம் மற்றும் தசை வலிக்கு பயனுள்ளது.", instruction: "சாப்பிட்டுக்கொண்டே எடுக்கவும்." },
            te: { name: "ఇబుప్రోఫెన్", use: "నొప్పి, వాపు మరియు జ్వరానికి. కీళ్ళ నొప్పి మరియు కండరాల నొప్పిలో ఉపయోగపడతాయి.", instruction: "ఆహారంతో తీసుకోండి." }
        }
    },
    "aspirin": {
        emoji: "❤️", category: "Blood Thinner / Pain",
        use: "Reduces pain and fever. Low doses used to prevent heart attacks and blood clots.",
        side: "Can cause stomach bleeding. Avoid if allergic to NSAIDs.",
        translations: {
            hi: { name: "एस्पिरिन", use: "दर्द और बुखार कम करता है। कम खुराक में दिल के दौरे रोकने के लिए।", instruction: "खाने के साथ लें।" },
            kn: { name: "ಆಸ್ಪಿರಿನ್", use: "ನೋವು ಮತ್ತು ಜ್ವರ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಹೃದಯಾಘಾತ ತಡೆಗಾಗಿ ಕಡಿಮೆ ಡೋಸ್.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "அஸ்பிரின்", use: "வலி மற்றும் காய்ச்சலைக் குறைக்கிறது. குறைந்த அளவில் இதய நோயைத் தடுக்கிறது.", instruction: "சாப்பிட்டுக்கொண்டே எடுக்கவும்." },
            te: { name: "ఆస్పిరిన్", use: "నొప్పి మరియు జ్వరాన్ని తగ్గిస్తుంది. తక్కువ మోతాదులో గుండె పోటు నివారణకు.", instruction: "ఆహారంతో తీసుకోండి." }
        }
    },
    "amoxicillin": {
        emoji: "🦠", category: "Antibiotic",
        use: "Antibiotic used to treat bacterial infections — throat infection, ear infection, pneumonia, urinary tract infections.",
        side: "Complete the full course. May cause allergic reaction in penicillin-allergic patients.",
        translations: {
            hi: { name: "अमोक्सिसिलिन", use: "बैक्टीरियल संक्रमण — गले, कान, निमोनिया, मूत्र मार्ग के लिए एंटीबायोटिक।", instruction: "पूरा कोर्स पूरा करें।" },
            kn: { name: "ಅಮಾಕ್ಸಿಸಿಲ್ಲಿನ್", use: "ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸೋಂಕು — ಗಂಟಲು, ಕಿವಿ, ನ್ಯುಮೋನಿಯಾ ವಿರುದ್ಧ ಪ್ರತಿಜೀವಕ.", instruction: "ಪ್ರಾರಂಭಿಸಿದ ಕೋರ್ಸ್ ಪೂರ್ಣಗೊಳಿಸಿ." },
            ta: { name: "அமாக்ஸிசிலின்", use: "தொண்டை, காது, நிமோனியா போன்ற பாக்டீரியா தொற்றுகளுக்கு நுண்ணுயிர் எதிர்ப்பி.", instruction: "முழு படிப்பையும் முடிக்கவும்." },
            te: { name: "అమాక్సిసిలిన్", use: "గొంతు, చెవి, న్యుమోనియా వంటి బాక్టీరియా ఇన్ఫెక్షన్లకు యాంటీబయాటిక్.", instruction: "పూర్తి కోర్సు పూర్తి చేయండి." }
        }
    },
    "metformin": {
        emoji: "🩸", category: "Diabetes",
        use: "Controls blood sugar in Type 2 diabetes. Helps the body use insulin more effectively.",
        side: "Take with meals. May cause nausea initially. Not for kidney disease patients.",
        translations: {
            hi: { name: "मेटफॉर्मिन", use: "टाइप 2 मधुमेह में रक्त शर्करा को नियंत्रित करता है।", instruction: "भोजन के साथ लें।" },
            kn: { name: "ಮೆಟ್‌ಫಾರ್ಮಿನ್", use: "ಟೈಪ್ 2 ಮಧುಮೇಹದಲ್ಲಿ ರಕ್ತದ ಸಕ್ಕರೆ ನಿಯಂತ್ರಿಸುತ್ತದೆ.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "மெட்ஃபார்மின்", use: "வகை 2 நீரிழிவில் இரத்த சர்க்கரையை கட்டுப்படுத்துகிறது.", instruction: "சாப்பிடும் போது எடுக்கவும்." },
            te: { name: "మెట్‌ఫార్మిన్", use: "టైప్ 2 మధుమేహంలో రక్తంలో చక్కెరను నియంత్రిస్తుంది.", instruction: "భోజనంతో తీసుకోండి." }
        }
    },
    "atorvastatin": {
        emoji: "❤️", category: "Cholesterol",
        use: "Lowers bad cholesterol (LDL) and reduces the risk of heart disease and stroke.",
        side: "Avoid grapefruit juice. Report muscle pain to your doctor.",
        translations: {
            hi: { name: "अटोर्वास्टेटिन", use: "खराब कोलेस्ट्रॉल (LDL) को कम करता है, हृदय रोग का जोखिम घटाता है।", instruction: "रात में लें।" },
            kn: { name: "ಅಟೊರ್ವಾಸ್ಟಾಟಿನ್", use: "ಕೆಟ್ಟ ಕೊಲೆಸ್ಟ್ರಾಲ್ (LDL) ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ಹೃದಯ ರೋಗದ ಅಪಾಯ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.", instruction: "ರಾತ್ರಿ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "அட்டோர்வாஸ்டாடின்", use: "கெட்ட கொலஸ்டிரால் (LDL) குறைக்கிறது, இதய நோய் அபாயத்தை குறைக்கிறது.", instruction: "இரவில் எடுக்கவும்." },
            te: { name: "అటోర్వాస్టాటిన్", use: "చెడు కొలెస్ట్రాల్ (LDL) తగ్గిస్తుంది, గుండె జబ్బుల ప్రమాదాన్ని తగ్గిస్తుంది.", instruction: "రాత్రి తీసుకోండి." }
        }
    },
    "omeprazole": {
        emoji: "🫁", category: "Acidity / Stomach",
        use: "Reduces stomach acid. Used for acidity, heartburn, ulcers, and GERD (acid reflux).",
        side: "Take before meals. Long-term use may affect magnesium levels.",
        translations: {
            hi: { name: "ओमेप्राज़ोल", use: "पेट के एसिड को कम करता है। एसिडिटी, सीने में जलन और अल्सर के लिए।", instruction: "खाने से पहले लें।" },
            kn: { name: "ಓಮೆಪ್ರಜೋಲ್", use: "ಹೊಟ್ಟೆಯ ಆಮ್ಲವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಆಮ್ಲೀಯತೆ ಮತ್ತು ಅಲ್ಸರ್‌ಗಾಗಿ.", instruction: "ಊಟಕ್ಕೆ ಮೊದಲು ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "ஒமேப்ரஸோல்", use: "வயிற்று அமிலத்தை குறைக்கிறது. அமிலத்தன்மை, நெஞ்செரிச்சல் மற்றும் புண்களுக்கு.", instruction: "சாப்பிடுவதற்கு முன் எடுக்கவும்." },
            te: { name: "ఒమేప్రజోల్", use: "కడుపు ఆమ్లాన్ని తగ్గిస్తుంది. అమ్లత, గుండెల్లో మంట మరియు పుండ్లకు.", instruction: "భోజనానికి ముందు తీసుకోండి." }
        }
    },
    "cetirizine": {
        emoji: "🌸", category: "Allergy",
        use: "Antihistamine for allergy symptoms — runny nose, itchy eyes, sneezing, skin rash (urticaria).",
        side: "May cause drowsiness. Avoid driving after taking.",
        translations: {
            hi: { name: "सेटिरिज़िन", use: "एलर्जी — बहती नाक, खुजली वाली आंखें, छींक और त्वचा के चकत्ते के लिए।", instruction: "रात में लें (नींद आ सकती है)।" },
            kn: { name: "ಸೆಟಿರಿಝಿನ್", use: "ಅಲರ್ಜಿ — ನೀರು ಸೋರುವ ಮೂಗು, ಕಣ್ಣಿನ ತುರಿಕೆ, ಚರ್ಮದ ದದ್ದು.", instruction: "ರಾತ್ರಿ ತೆಗೆದುಕೊಳ್ಳಿ (ನಿದ್ದೆ ಬರಬಹುದು)." },
            ta: { name: "செட்டிரிசின்", use: "ஒவ்வாமை — ஒழுகும் மூக்கு, கண் அரிப்பு, தும்மல் மற்றும் தோல் வழிப்பு.", instruction: "இரவில் எடுக்கவும் (தூக்கம் வரலாம்)." },
            te: { name: "సెటిరిజైన్", use: "అలెర్జీ — ముక్కు కారడం, కంటి దురద, తుమ్ము మరియు చర్మ దద్దుర్లు.", instruction: "రాత్రి తీసుకోండి (నిద్ర రావచ్చు)." }
        }
    },
    "amlodipine": {
        emoji: "💓", category: "Blood Pressure",
        use: "Used to treat high blood pressure (hypertension) and chest pain (angina). Relaxes blood vessels.",
        side: "May cause swelling in ankles/feet. Report severe dizziness.",
        translations: {
            hi: { name: "अम्लोडिपिन", use: "उच्च रक्तचाप और सीने में दर्द के लिए। रक्त वाहिकाओं को आराम देता है।", instruction: "रोज एक ही समय पर लें।" },
            kn: { name: "ಅಮ್ಲೋಡಿಪಿನ್", use: "ಅಧಿಕ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಎದೆ ನೋವಿಗಾಗಿ. ರಕ್ತನಾಳಗಳನ್ನು ಸಡಿಲಗೊಳಿಸುತ್ತದೆ.", instruction: "ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯದಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "அம்லோடிபின்", use: "உயர் இரத்த அழுத்தம் மற்றும் மார்பு வலிக்கு. இரத்த நாளங்களை தளர்த்துகிறது.", instruction: "தினமும் ஒரே நேரத்தில் எடுக்கவும்." },
            te: { name: "అమ్లోడిపైన్", use: "అధిక రక్తపోటు మరియు ఛాతీ నొప్పికి. రక్త నాళాలను సడలిస్తుంది.", instruction: "ప్రతిరోజూ ఒకే సమయంలో తీసుకోండి." }
        }
    },
    "pantoprazole": {
        emoji: "🫁", category: "Acidity / Stomach",
        use: "Reduces stomach acid. Used for peptic ulcers, GERD, and stomach inflammation.",
        side: "Take 30–60 minutes before breakfast. Report dark stools to your doctor.",
        translations: {
            hi: { name: "पैन्टोप्राजोल", use: "पेट में एसिड कम करता है। अल्सर, GERD के लिए।", instruction: "नाश्ते से 30 मिनट पहले लें।" },
            kn: { name: "ಪ್ಯಾಂಟೊಪ್ರಜೋಲ್", use: "ಹೊಟ್ಟೆ ಆಮ್ಲ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಅಲ್ಸರ್, GERD ಗಾಗಿ.", instruction: "ಬೆಳಿಗ್ಗೆ 30 ನಿಮಿಷ ಮೊದಲು ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "பான்டோப்ரஸோல்", use: "வயிற்று அமிலத்தை குறைக்கிறது. அல்சர் மற்றும் GERD க்கு.", instruction: "காலை உணவுக்கு 30 நிமிடம் முன் எடுக்கவும்." },
            te: { name: "పాంటోప్రజోల్", use: "కడుపు ఆమ్లాన్ని తగ్గిస్తుంది. పుండ్లు మరియు GERD కు.", instruction: "అల్పాహారానికి 30 నిమిషాల ముందు తీసుకోండి." }
        }
    },
    "azithromycin": {
        emoji: "🦠", category: "Antibiotic",
        use: "Antibiotic used for respiratory infections, throat infection, and skin infections.",
        side: "Take on empty stomach. Complete the full 3–5 day course.",
        translations: {
            hi: { name: "एज़िथ्रोमाइसिन", use: "श्वसन संक्रमण, गले और त्वचा के संक्रमण के लिए एंटीबायोटिक।", instruction: "खाली पेट लें। पूरा कोर्स करें।" },
            kn: { name: "ಅಜಿಥ್ರೊಮೈಸಿನ್", use: "ಉಸಿರಾಟದ ಸೋಂಕು, ಗಂಟಲು ಸೋಂಕಿಗಾಗಿ ಪ್ರತಿಜೀವಕ.", instruction: "ಖಾಲಿ ಹೊಟ್ಟೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "அசித்ரோமைசின்", use: "சுவாச மற்றும் தொண்டை தொற்றுகளுக்கு நுண்ணுயிர் எதிர்ப்பி.", instruction: "வெற்று வயிற்றில் எடுக்கவும்." },
            te: { name: "అజిత్రోమైసిన్", use: "శ్వాస మరియు గొంతు ఇన్ఫెక్షన్లకు యాంటీబయాటిక్.", instruction: "ఖాళీ కడుపుతో తీసుకోండి." }
        }
    },
    "diclofenac": {
        emoji: "🦴", category: "Pain / Anti-inflammatory",
        use: "Relieves pain, swelling, and stiffness from arthritis, sprains, and sports injuries.",
        side: "Take with food. Not recommended during pregnancy. Avoid long-term use.",
        translations: {
            hi: { name: "डाइक्लोफेनाक", use: "गठिया, मोच और खेल चोटों से दर्द, सूजन से राहत।", instruction: "खाने के साथ लें।" },
            kn: { name: "ಡಿಕ್ಲೋಫೆನಾಕ್", use: "ಸಂಧಿವಾತ, ಮಚ್ಚ ಮತ್ತು ತೊಡೆ ಗಾಯಗಳಿಂದ ನೋವು ಮತ್ತು ಉರಿಯೂತ ಪರಿಹಾರ.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "டைக்ளோஃபெனாக்", use: "கீல்வாதம், சுளுக்கு மற்றும் விளையாட்டு காயங்களில் வலி மற்றும் வீக்கம் தணிக்க.", instruction: "சாப்பிட்டுக்கொண்டே எடுக்கவும்." },
            te: { name: "డైక్లోఫెనాక్", use: "కీళ్ళ నొప్పి, మచ్చలు మరియు స్పోర్ట్స్ గాయాలకు నొప్పి మరియు వాపు నివారణ.", instruction: "ఆహారంతో తీసుకోండి." }
        }
    },
    "vitamin d3": {
        emoji: "☀️", category: "Supplement",
        use: "Vitamin D supplement for bone health, immunity, and calcium absorption. Used for deficiency.",
        side: "Take with a fatty meal for best absorption. Avoid megadoses.",
        translations: {
            hi: { name: "विटामिन D3", use: "हड्डियों की मजबूती, इम्यूनिटी और कैल्शियम अवशोषण के लिए।", instruction: "भोजन के साथ लें।" },
            kn: { name: "ವಿಟಮಿನ್ D3", use: "ಮೂಳೆ ಆರೋಗ್ಯ, ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಹೀರಿಕೊಳ್ಳುವಿಕೆಗಾಗಿ.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "விட்டமின் D3", use: "எலும்பு ஆரோக்கியம், நோய் எதிர்ப்பு சக்தி மற்றும் கால்சியம் உறிஞ்சலுக்கு.", instruction: "சாப்பிட்டுக்கொண்டே எடுக்கவும்." },
            te: { name: "విటమిన్ D3", use: "ఎముక ఆరోగ్యం, రోగనిరోధకత మరియు కాల్షియం శోషణకు.", instruction: "ఆహారంతో తీసుకోండి." }
        }
    },
    "levothyroxine": {
        emoji: "🦋", category: "Thyroid",
        use: "Thyroid hormone replacement for hypothyroidism (underactive thyroid). Restores normal metabolism.",
        side: "Take on empty stomach 30 min before breakfast. Regular blood tests needed.",
        translations: {
            hi: { name: "लेवोथायरोक्सिन", use: "थायरॉइड हार्मोन प्रतिस्थापन। हाइपोथायरायडिज्म के लिए।", instruction: "नाश्ते से 30 मिनट पहले खाली पेट लें।" },
            kn: { name: "ಲೆವೊಥೈರಾಕ್ಸಿನ್", use: "ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನ್ ಬದಲಿ ಚಿಕಿತ್ಸೆ.", instruction: "ಬೆಳಿಗ್ಗೆ ಉಪಾಹಾರಕ್ಕೆ 30 ನಿಮಿಷ ಮೊದಲು ಖಾಲಿ ಹೊಟ್ಟೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "லெவோதைராக்சின்", use: "தைராய்டு ஹார்மோன் மாற்று. ஹைப்போதைராய்டிசத்திற்கு.", instruction: "காலை உணவுக்கு 30 நிமிடம் முன் வெற்று வயிற்றில் எடுக்கவும்." },
            te: { name: "లెవోథైరాక్సిన్", use: "థైరాయిడ్ హార్మోన్ భర్తీ. హైపోథైరాయిడిజం కు.", instruction: "అల్పాహారానికి 30 నిమిషాల ముందు ఖాళీ కడుపుతో తీసుకోండి." }
        }
    },
    "calcium": {
        emoji: "🦴", category: "Supplement",
        use: "Calcium supplement for bone health, teeth, and muscle function. Often prescribed with Vitamin D.",
        side: "Take with meals. Do not take with iron supplements at the same time.",
        translations: {
            hi: { name: "कैल्शियम", use: "हड्डियों और दांतों की मजबूती के लिए। अक्सर विटामिन D के साथ दिया जाता है।", instruction: "भोजन के साथ लें।" },
            kn: { name: "ಕ್ಯಾಲ್ಸಿಯಂ", use: "ಮೂಳೆ ಮತ್ತು ಹಲ್ಲಿನ ಗಟ್ಟಿಯಾಗಲು. ವಿಟಮಿನ್ D ಜೊತೆ ನೀಡಲಾಗುತ್ತದೆ.", instruction: "ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
            ta: { name: "கால்சியம்", use: "எலும்பு மற்றும் பல் ஆரோக்கியத்திற்கு. வைட்டமின் D உடன் பரிந்துரைக்கப்படுகிறது.", instruction: "சாப்பிட்டுக்கொண்டே எடுக்கவும்." },
            te: { name: "కాల్షియం", use: "ఎముక మరియు దంతాల ఆరోగ్యానికి. విటమిన్ D తో పాటు ఇవ్వబడుతుంది.", instruction: "ఆహారంతో తీసుకోండి." }
        }
    }
};

/* ===== Demo Prescription Text ===== */
const DEMO_TEXT = `Dr. Ravi Kumar MD
Apollo Clinic, Bengaluru

Patient: Ravi M, Age 52
Date: 05/03/2026

Rx:

1. Tab Paracetamol 500mg — 1-0-1 (After food)
   x 5 days (for fever and pain)

2. Tab Amoxicillin 250mg — 1-1-1 (After food)
   x 7 days (complete the course)

3. Cap Omeprazole 20mg — 1-0-0 (Before food)
   x 7 days

4. Syp Cetirizine 10ml — 0-0-1 (At bedtime)
   x 5 days (for cold/allergy)

Advice: Rest, warm fluids. Review after 5 days.

Dr. Ravi Kumar
Reg No: KAR-12345`;

/* ===== App State ===== */
let currentLang = 'en';
let currentPrescription = { text: '', medicines: [], imageUrl: null, timestamp: null };
let savedPrescriptions = JSON.parse(localStorage.getItem('mt_prescriptions') || '[]');
let reminders = JSON.parse(localStorage.getItem('mt_reminders') || '[]');

/* ===== Screen Navigation ===== */
function go(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    if (screenId === 'screen-history') renderHistory();
    if (screenId === 'screen-reminders') renderReminders();
    if (screenId === 'screen-home') updateStats();
    window.scrollTo(0, 0);
}

/* ===== Dark Mode ===== */
const darkToggle = document.getElementById('dark-toggle');
let isDark = localStorage.getItem('mt_dark') === 'true';
applyTheme();

darkToggle.addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('mt_dark', isDark);
    applyTheme();
    showToast(isDark ? '🌙 Dark mode on' : '☀️ Light mode on');
});

function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    darkToggle.textContent = isDark ? '☀️' : '🌙';
}

/* ===== File Upload ===== */
function triggerUpload() {
    document.getElementById('file-input').click();
}
function triggerCamera() {
    document.getElementById('camera-input').click();
}

document.getElementById('file-input').addEventListener('change', e => handleFile(e.target.files[0]));
document.getElementById('camera-input').addEventListener('change', e => handleFile(e.target.files[0]));

const uploadZone = document.getElementById('upload-zone');
uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
uploadZone.addEventListener('drop', e => {
    e.preventDefault(); uploadZone.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
});

function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { showToast('⚠️ Please upload an image file'); return; }
    const url = URL.createObjectURL(file);
    currentPrescription.imageUrl = url;
    go('screen-processing');
    runOCR(file);
}

/* ===== Demo Load ===== */
function loadDemo() {
    currentPrescription.imageUrl = null;
    go('screen-processing');
    simulateProgress(() => {
        processOCRResult(DEMO_TEXT);
    });
}

/* ===== OCR via Tesseract ===== */
async function runOCR(file) {
    try {
        setProcessing('Reading prescription...', 'OCR engine starting');
        setProgress(10);
        const worker = await Tesseract.createWorker('eng', 1, {
            logger: m => {
                if (m.status === 'recognizing text') {
                    setProgress(10 + Math.floor(m.progress * 75));
                    setProcessing('Extracting text...', `${Math.floor(m.progress * 100)}% complete`);
                } else {
                    setProcessing(m.status, '');
                }
            }
        });
        setProgress(90);
        setProcessing('Analysing medicines...', 'Almost done');
        const result = await worker.recognize(file);
        await worker.terminate();
        setProgress(100);
        setTimeout(() => processOCRResult(result.data.text), 400);
    } catch (err) {
        console.error('OCR Error:', err);
        showToast('⚠️ OCR failed. Loading demo data.');
        processOCRResult(DEMO_TEXT);
    }
}

function setProcessing(text, sub) {
    document.getElementById('processing-text').textContent = text;
    document.getElementById('processing-sub').textContent = sub;
}
function setProgress(val) {
    document.getElementById('progress-fill').style.width = val + '%';
}
function simulateProgress(callback) {
    let p = 0;
    const msgs = ['Loading prescription...', 'Parsing text...', 'Identifying medicines...', 'Translating...'];
    const iv = setInterval(() => {
        p = Math.min(p + Math.random() * 18 + 5, 95);
        setProgress(p);
        setProcessing(msgs[Math.floor(p / 25)] || msgs[3], `${Math.floor(p)}% complete`);
        if (p >= 95) { clearInterval(iv); setProgress(100); setTimeout(callback, 400); }
    }, 220);
}

/* ===== Process OCR Result ===== */
function processOCRResult(text) {
    currentPrescription.text = text;
    currentPrescription.medicines = detectMedicines(text);
    currentPrescription.timestamp = new Date().toISOString();
    go('screen-result');
    renderResult();
}

/* ===== Medicine Detection ===== */
function detectMedicines(text) {
    const lowerText = text.toLowerCase();
    const found = [];
    Object.entries(MEDICINE_DB).forEach(([key, med]) => {
        if (lowerText.includes(key)) {
            const dosageMatch = text.match(new RegExp(`(${key}[\\w\\s]*)\\s*(\\d+\\s*mg|\\d+\\s*ml|\\d+\\s*mcg)?`, 'i'));
            const dose = dosageMatch && dosageMatch[2] ? dosageMatch[2].trim() : 'As prescribed';
            found.push({ key, ...med, dose });
        }
    });
    return found;
}

/* ===== Render Result Screen ===== */
function renderResult() {
    const imgEl = document.getElementById('result-img');
    if (currentPrescription.imageUrl) {
        imgEl.src = currentPrescription.imageUrl;
        imgEl.style.display = 'block';
    } else {
        imgEl.style.display = 'none';
    }
    document.getElementById('raw-text-display').textContent = currentPrescription.text || '—';
    renderMedicineCards();
}

function renderMedicineCards() {
    const list = document.getElementById('medicine-list');
    const none = document.getElementById('no-meds');
    list.innerHTML = '';
    if (currentPrescription.medicines.length === 0) {
        none.style.display = 'block'; return;
    }
    none.style.display = 'none';
    currentPrescription.medicines.forEach((med, i) => {
        const card = document.createElement('div');
        card.className = 'medicine-card';
        card.id = `med-card-${i}`;
        const transData = currentLang !== 'en' ? med.translations[currentLang] : null;
        card.innerHTML = `
      <div class="medicine-header" onclick="toggleMed(${i})">
        <div class="medicine-icon-wrap">${med.emoji}</div>
        <div class="medicine-info">
          <div class="medicine-name">${transData ? transData.name : capitalise(med.key)}</div>
          <span class="medicine-dose-pill">${med.dose}</span>
        </div>
        <span class="medicine-chevron">▾</span>
      </div>
      <div class="medicine-body">
        <div class="med-section-label">What it does</div>
        <div class="med-use">${transData ? transData.use : med.use}</div>
        ${transData ? `
        <div class="med-translation">
          <div class="med-translation-lang">${getLangName(currentLang)}</div>
          <div class="med-translation-text">${transData.instruction}</div>
        </div>` : `<div class="med-side-note"><span>⚠️</span> ${med.side}</div>`}
        <button class="reminder-chip-btn" onclick="openReminderModalForMed('${capitalise(med.key)} ${med.dose}')">
          ⏰ Set Reminder
        </button>
      </div>
    `;
        list.appendChild(card);
    });
}

function toggleMed(i) {
    const card = document.getElementById(`med-card-${i}`);
    card.classList.toggle('expanded');
}

function capitalise(str) {
    return str.replace(/\b\w/g, c => c.toUpperCase());
}
function getLangName(code) {
    return { hi: 'Hindi', kn: 'Kannada', ta: 'Tamil', te: 'Telugu', en: 'English' }[code] || code;
}

/* ===== Language Toggle ===== */
function setLang(el, lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    renderMedicineCards();
}

/* ===== Save Prescription ===== */
function savePrescription() {
    const entry = {
        id: Date.now(),
        timestamp: currentPrescription.timestamp || new Date().toISOString(),
        text: currentPrescription.text,
        medicines: currentPrescription.medicines.map(m => ({ key: m.key, emoji: m.emoji, dose: m.dose })),
        imageUrl: null // don't persist blob URLs
    };
    savedPrescriptions.unshift(entry);
    localStorage.setItem('mt_prescriptions', JSON.stringify(savedPrescriptions));
    updateStats();
    showToast('✅ Prescription saved!');
    setTimeout(() => go('screen-history'), 1000);
}

/* ===== Render History ===== */
function renderHistory() {
    const list = document.getElementById('history-list');
    const empty = document.getElementById('history-empty');
    list.innerHTML = '';
    if (savedPrescriptions.length === 0) {
        empty.style.display = 'flex'; return;
    }
    empty.style.display = 'none';
    savedPrescriptions.forEach(item => {
        const date = new Date(item.timestamp);
        const dateStr = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        const timeStr = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        const card = document.createElement('div');
        card.className = 'history-item';
        card.innerHTML = `
      <div class="history-item-icon">📋</div>
      <div class="history-item-body">
        <div class="history-item-title">Prescription — ${dateStr}</div>
        <div class="history-item-meta">${timeStr} &nbsp;·&nbsp; ${item.medicines.length} medicine${item.medicines.length !== 1 ? 's' : ''} detected</div>
        <div class="history-item-tags">
          ${item.medicines.slice(0, 3).map(m => `<span class="tag">${m.emoji} ${capitalise(m.key)}</span>`).join('')}
          ${item.medicines.length > 3 ? `<span class="tag teal">+${item.medicines.length - 3} more</span>` : ''}
        </div>
      </div>
      <button class="delete-btn" onclick="deleteRecord(${item.id}, event)" title="Delete">🗑️</button>
    `;
        card.addEventListener('click', () => {
            currentPrescription = { text: item.text, medicines: item.medicines.map(m => ({ ...MEDICINE_DB[m.key], key: m.key, dose: m.dose })), imageUrl: null, timestamp: item.timestamp };
            renderResult();
            go('screen-result');
        });
        list.appendChild(card);
    });
}

function deleteRecord(id, e) {
    e.stopPropagation();
    savedPrescriptions = savedPrescriptions.filter(p => p.id !== id);
    localStorage.setItem('mt_prescriptions', JSON.stringify(savedPrescriptions));
    updateStats();
    renderHistory();
    showToast('🗑️ Deleted');
}

/* ===== Stats ===== */
function updateStats() {
    document.getElementById('stat-saved').textContent = savedPrescriptions.length;
    const allMeds = savedPrescriptions.reduce((a, p) => a + (p.medicines?.length || 0), 0);
    document.getElementById('stat-meds').textContent = allMeds;
    document.getElementById('stat-reminders').textContent = reminders.filter(r => r.active).length;
}
updateStats();

/* ===== Reminders ===== */
function openReminderModal() {
    document.getElementById('rem-medicine').value = '';
    document.getElementById('rem-time').value = '08:00';
    document.getElementById('rem-dose').value = '';
    document.getElementById('days-grid').querySelectorAll('.day-chip').forEach((c, i) => {
        c.classList.toggle('selected', i < 5);
    });
    document.getElementById('reminder-modal').classList.add('open');
}
function openReminderModalForMed(medName) {
    document.getElementById('rem-medicine').value = medName;
    document.getElementById('rem-time').value = '08:00';
    document.getElementById('rem-dose').value = '1 tablet';
    document.getElementById('days-grid').querySelectorAll('.day-chip').forEach((c, i) => {
        c.classList.toggle('selected', i < 5);
    });
    document.getElementById('reminder-modal').classList.add('open');
}
function closeReminderModal() {
    document.getElementById('reminder-modal').classList.remove('open');
}

document.getElementById('days-grid').querySelectorAll('.day-chip').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('selected'));
});

function saveReminder() {
    const med = document.getElementById('rem-medicine').value.trim();
    const time = document.getElementById('rem-time').value;
    const dose = document.getElementById('rem-dose').value.trim();
    if (!med || !time) { showToast('⚠️ Please fill in all fields'); return; }
    const days = Array.from(document.querySelectorAll('.day-chip.selected')).map(c => c.dataset.d);
    const rem = { id: Date.now(), med, time, dose: dose || 'As prescribed', days, active: true };
    reminders.push(rem);
    localStorage.setItem('mt_reminders', JSON.stringify(reminders));
    closeReminderModal();
    updateStats();
    showToast('⏰ Reminder set!');
    if (document.getElementById('screen-reminders').classList.contains('active')) renderReminders();
    scheduleNotification(rem);
}

function renderReminders() {
    const list = document.getElementById('reminder-list');
    const empty = document.getElementById('reminder-empty');
    list.innerHTML = '';
    if (reminders.length === 0) { empty.style.display = 'flex'; return; }
    empty.style.display = 'none';
    reminders.forEach(rem => {
        // Parse AM/PM
        const [hStr, mStr] = rem.time.split(':');
        const h = parseInt(hStr, 10);
        const period = h >= 12 ? 'PM' : 'AM';
        const displayH = h % 12 || 12;
        const displayTime = `${displayH}:${mStr}`;

        const el = document.createElement('div');
        el.className = 'reminder-item';
        const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const dayDots = allDays.map((d, i) =>
            `<div class="day-dot ${rem.days.includes(d) ? 'on' : ''}">${dayLabels[i]}</div>`
        ).join('');
        el.innerHTML = `
      <div class="reminder-time-block">
        <div class="reminder-time">${displayTime}</div>
        <div class="reminder-period">${period}</div>
      </div>
      <div class="reminder-body">
        <div class="reminder-med-name">${rem.med}</div>
        <div class="reminder-dose">${rem.dose}</div>
        <div class="reminder-days-row">${dayDots}</div>
      </div>
      <button class="toggle-switch ${rem.active ? 'on' : ''}" onclick="toggleReminder(${rem.id})"></button>
      <button class="delete-btn" onclick="deleteReminder(${rem.id})" title="Delete">🗑️</button>
    `;
        list.appendChild(el);
    });
}

function toggleReminder(id) {
    const rem = reminders.find(r => r.id === id);
    if (rem) { rem.active = !rem.active; localStorage.setItem('mt_reminders', JSON.stringify(reminders)); renderReminders(); updateStats(); }
}
function deleteReminder(id) {
    reminders = reminders.filter(r => r.id !== id);
    localStorage.setItem('mt_reminders', JSON.stringify(reminders));
    updateStats(); renderReminders();
    showToast('🗑️ Reminder deleted');
}

function scheduleNotification(rem) {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
        Notification.requestPermission().then(p => { if (p === 'granted') showToast('🔔 Notifications enabled!'); });
    }
}

/* ===== Emergency ===== */
function openEmergency() { document.getElementById('emergency-modal').classList.add('open'); }
function closeEmergency() { document.getElementById('emergency-modal').classList.remove('open'); }

/* ===== Toast ===== */
function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3100);
}

/* ===== Modal backdrop close ===== */
['reminder-modal', 'emergency-modal'].forEach(id => {
    document.getElementById(id).addEventListener('click', function (e) {
        if (e.target === this) this.classList.remove('open');
    });
});
