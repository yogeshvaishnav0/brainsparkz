const translations = {
    en: {
        websiteName: "BrainSparkz",
        tagline: "Learn. Play. Level Up.",
        getStarted: "Get Started",
        alreadyHaveAccount: "I already have an account",
        selectLanguage: "Select Language",
        login: "Login",
        selectRole: "Select Role",
        student: "Student",
        teacher: "Teacher",
        username: "Username",
        password: "Password",
        createAccount: "Create a new account",
        register: "Register",
        email: "Email",
        fullName: "Full Name",
        gender: "Gender",
        male: "Male",
        female: "Female",
        other: "Other",
        schoolCode: "School Code",
        rollNo: "Roll Number",
        class: "Class",
        stream: "Stream",
        arts: "Arts",
        commerce: "Commerce",
        science: "Science",
        optional: "Optional",
        selectSubjects: "Select your subjects",
        selectAtLeast: "Select at least 3 subjects",
        start: "Start",
        continue: "Continue",
        profile: "Profile",
        leaderboard: "Leaderboard",
        logout: "Logout",
        saveChanges: "Save Changes",
        markAsComplete: "Mark as Complete",
        summary: "Summary",
        quiz: "Quiz",
        game: "Game",
        activities: "Activities",
        contentComingSoon: "Content will be added soon",
        xpPoints: "XP",
        dayStreak: "Day Streak",
        subjects: {
            science: "Science",
            maths: "Mathematics",
            sst: "Social Studies",
            english: "English",
            hindi: "Hindi",
            sanskrit: "Sanskrit",
            odia: "Odia",
            gujarati: "Gujarati",
            biology: "Biology",
            chemistry: "Chemistry",
            physics: "Physics",
            history: "History",
            geography: "Geography",
            computerScience: "Computer Science",
            accounts: "Accounts",
            politicalScience: "Political Science",
            businessStudies: "Business Studies",
            economics: "Economics"
        }
    },
    hi: {
        websiteName: "ब्रेनस्पार्क्स",
        tagline: "सीखें।  खेलें।  स्तर उठाएँ।",
        getStarted: "शुरू करें",
        alreadyHaveAccount: "मेरे पास पहले से खाता है",
        selectLanguage: "भाषा चुनें",
        login: "लॉगिन",
        selectRole: "भूमिका चुनें",
        student: "छात्र",
        teacher: "शिक्षक",
        username: "उपयोगकर्ता नाम",
        password: "पासवर्ड",
        createAccount: "नया खाता बनाएं",
        register: "पंजीकरण",
        email: "ईमेल",
        fullName: "पूरा नाम",
        gender: "लिंग",
        male: "पुरुष",
        female: "महिला",
        other: "अन्य",
        schoolCode: "स्कूल कोड",
        rollNo: "रोल नंबर",
        class: "कक्षा",
        stream: "स्ट्रीम",
        arts: "कला",
        commerce: "वाणिज्य",
        science: "विज्ञान",
        optional: "वैकल्पिक",
        selectSubjects: "अपने विषयों का चयन करें",
        selectAtLeast: "कम से कम 3 विषयों का चयन करें",
        start: "शुरू करें",
        continue: "जारी रखें",
        profile: "प्रोफाइल",
        leaderboard: "लीडरबोर्ड",
        logout: "लॉगआउट",
        saveChanges: "परिवर्तन सहेजें",
        markAsComplete: "पूर्ण के रूप में चिह्नित करें",
        summary: "सारांश",
        quiz: "प्रश्नोत्तरी",
        game: "खेल",
        activities: "गतिविधियां",
        contentComingSoon: "सामग्री जल्द ही जोड़ी जाएगी",
        xpPoints: "XP",
        dayStreak: "दिन की लकीर",
        subjects: {
            science: "विज्ञान",
            maths: "गणित",
            sst: "सामाजिक अध्ययन",
            english: "अंग्रेजी",
            hindi: "हिंदी",
            sanskrit: "संस्कृत",
            odia: "ओडिया",
            gujarati: "गुजराती",
            biology: "जीव विज्ञान",
            chemistry: "रसायन विज्ञान",
            physics: "भौतिक विज्ञान",
            history: "इतिहास",
            geography: "भूगोल",
            computerScience: "कंप्यूटर विज्ञान",
            accounts: "लेखा",
            politicalScience: "राजनीति विज्ञान",
            businessStudies: "व्यावसायिक अध्ययन",
            economics: "अर्थशास्त्र"
        }
    },

};

function changeLanguage(lang) {
    localStorage.setItem('BrainSparkz-language', lang);

    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key, lang);
        if (translation) {
            element.textContent = translation;
        }
    });
}

function getTranslation(key, lang = 'en') {
    const keys = key.split('.');
    let value = translations[lang] || translations.en;

    for (const k of keys) {
        value = value?.[k];
    }

    return value || key;
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function () {
    const savedLanguage = localStorage.getItem('BrainSparkz-language') || 'en';
    changeLanguage(savedLanguage);
});