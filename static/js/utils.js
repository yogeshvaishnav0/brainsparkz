// Toast notification system
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Subject data
const syllabusByClassAndSubject = {
    '6': {
        science: ['The Wonderful World of Science', 'Diversity in the Living World', 'Mindful Eating', 'Exploring Magnets', 'Measurement of Length and...', 'Materials Around Us', 'States of Water', 'Solutes, Solvents, Solutions', 'Living Creatures', 'Nature’s Treasures', 'Beyond Earth'],
        maths: ['Patterns in Mathematics', 'Lines and Angles', 'Number Play', 'Data Handling and Presentation', 'Prime Time', 'Perimeter and Area', 'Fractions', 'Playing with Constructions', 'Symmetry', 'The Other Side of Zero'],
        sst: ['Locating Places on the Earth', 'Oceans and Continents', 'Landforms and Life', 'Timeline & Sources of History', 'India That is Bharat', 'Beginnings of Indian Civilisation', 'India’s Cultural Roots, Unity in Diversity', 'Family, Community, Grassroots Democracy', 'The Value of Work, Economic Activities'],
        english: ['Unit 1: A Bottle of Dew', 'Unit 2: The Unlikely Best Friends', 'Unit 3: Neem Baba', 'Unit 4: Change of Heart', 'Unit 5: Hamara Bharat'],
        hindi: ['मातृभूमि', 'गोल', 'पहली बूँद', 'हार की जीत', 'रहीम के दोहे', 'नहीं होना बीमार', 'मेरी माँ'],
        sanskrit: ['वयं वर्णमालां पठामः', 'एषः कः एषा का एतत् किम्', 'अहं च त्वं च', 'अहं प्रातः उत्तिष्ठामि', 'शूराः वयं धीराः वयम्', 'चित्रकारः', 'अतिथिदेवो भव', 'बुद्धिः सर्वार्थसाधिका', 'अन्नाद् भवन्ति भूता', 'त्वम् आपणं गच्छ']
    },
    '7': {
        science: ['The Ever Evolving World', 'Substances Acidic, Basic...', 'Electricity Circuits', 'The World of Metals and Non...', 'Changes Around Us', 'Adolescence: Growth & Change', 'Measurement of Time and Motion', 'Life Processes in Animals', 'Life Processes in Plants', 'Light, Shadows, Reflections', 'Earth, Moon, Sun', 'Nature’s Harmony; Our Home Earth'],
        maths: ['Large Numbers Around Us', 'Arithmetic Expressions', 'A Peek Beyond the Point', 'Expressions using Letter Numbers', 'Parallel and Intersecting Lines', 'Number Play', 'A Tale of Three Intersecting Lines', 'Working with Fractions', 'Areas of Parallelograms and Triangles', 'Circles'],
        sst: ['Geographical Diversity of India', 'Understanding the Weather', 'Climates of India', 'New Cities and States', 'Rise of Empires', 'The Age of Reorganisation', 'Our Cultural Heritage', 'From the Rulers to the Ruled', 'Barter to Money, Understanding Markets'],
        english: ['Unit 1: The Day the River Spoke', 'Unit 2: Animals Birds and Dr Dolittle', 'Unit 3: My Brother’s Great Invention', 'Unit 4: The Tunnel', 'Unit 5: A Homage to Our Brave Soldiers'],
        hindi: ['माँ कह एक कहानी', 'तीन बुद्धिमान', 'फूल और काँटा', 'पानी रे पानी', 'नहीं होना बीमार', 'गिरिधर कविराय कुंडलिया'],
        sanskrit: ['वन्दे भारतमातरम्', 'नित्यं पिबामः सुभाषितरसम्', 'मित्राय नम:', 'आम्लं द्राक्षाफलम्', 'सेवा हि परमो धर्मः', 'क्रीडाम वयं श्लोकान्त्याक्षरीम्', 'ईशावास्यम् इदं सर्वम्', 'हितं मनोहारि च', 'सप्तभगिन्यः', 'दशमः कः']
    },
    '8': {
        science: ['Investigative World of Science', 'The Invisible Living World', 'Health The Ultimate Treasure', 'Electricity Magnetic and Heating', 'Exploring Forces', 'Pressure, Winds, Storms...', 'Elements, Compounds, Mixtures', 'Life Processes', 'Light, Mirrors, Lenses', 'Keeping Time with the Skies', 'Why Do We Fall ill; Natural Resources', 'Improvement in Food Resources'],
        maths: ['A Square and A Cube', 'Power Play', 'A Story of Numbers', 'Quadrilaterals', 'Number Play', 'We Distribute Yet Things Multiply', 'Proportional Reasoning 1', 'Quadrilaterals', 'Circles/Areas Related to Circles', 'Surface Areas and Volumes'],
        sst: ['Natural Resources and Their Use', 'Reshaping India’s Political Map', 'The Rise of the Marathas', 'Colonial Era in India', 'Universal Franchise & Electoral System', 'Parliamentary System, Factors of Production'],
        english: ['Unit 1: The Wit that Won Hearts', 'Unit 2: A Tale of Valour', 'Unit 3: The Case of the Fifth Word', 'Unit 4: The Cherry Tree', 'Unit 5: Feathered Friend'],
        hindi: ['स्वदेश', 'दो गौरैया', 'एक आशीर्वाद', 'हार की जीत', 'कबीर के दोहे', 'एक टोकरी भर मिट्टी'],
        sanskrit: ['सुभाषितानि', 'बिलस्य वाणी न कदापि मे श्रुता', 'डिजीभारतम्', 'सदैव पुरतो निधेहि चरणम्', 'कण्टकेनैव कण्टकम्', 'गृहं शून्यं सुतां विना', 'भारतजनताऽहम्', 'संसारसागरस्य नायकाः', 'पर्यावरणम्', 'नीतिनवनीतम्']
    },
    '9': {
        science: ['Matter in Our Surroundings', 'Is Matter Around Us Pure', 'Atoms and Molecules', 'Structure of the Atom', 'The Fundamental Unit of Life', 'Tissues', 'Diversity in Living Organisms', 'Motion; Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound', 'Natural Resources'],
        maths: ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations in Two Variables', 'Introduction to Euclid\'s Geometry', 'Lines and Angles', 'Triangles', 'Quadrilaterals', 'Areas of Parallelograms and Triangles', 'Circles', 'Constructions', 'Heron\'s Formula; Surface Areas & Volumes', 'Statistics; Probability'],
        sst: ['History: French Revolution, Russian Revolution, Nazism', 'Geography: India Size & Location, Physical Features, Climate', 'Civics: Democracy, Constitutional Design, Elections', 'Economics: Village Palampur, People as Resource, Poverty'],
        english: ['The Fun They Had', 'The Sound of Music', 'The Little Girl', 'A Truly Beautiful Mind', 'The Snake and the Mirror', 'My Childhood', 'Reach for the Top', 'Kathmandu', 'If I Were You'],
        hindi: ['दो बैलों की कथा', 'ल्हासा की ओर', 'उपभोक्तावाद', 'साँवले सपनों की याद', 'प्रेमचंद के फटे जूते', 'मेरे बचपन के दिन', 'साखियाँ/सबद', 'वाख', 'सवैये', 'कैदी और कोकिला', 'ग्राम श्री', 'मेघ आए'],
        sanskrit: ['भारतीवसन्तगीतिः', 'स्वर्णकाकः', 'गोदोहनम्', 'सूक्तिमौक्तिकम्', 'भ्रान्तो बालः', 'लौहतुला', 'सिकतासेतुः', 'जटायोः शौर्यम्', 'पर्यावरणम्', 'वाडमनःप्राणस्वरूपम्']
    },
    '10': {
        science: ['Chemical Reactions and Equations', 'Acids, Bases and Salts', 'Metals and Non-Metals', 'Carbon and Its Compounds', 'Life Processes', 'Control and Coordination', 'How Do Organisms Reproduce', 'Heredity', 'Light Reflection and Refraction', 'Human Eye and Colourful World', 'Electricity', 'Magnetic Effects of Electric Current', 'Our Environment'],
        maths: ['Real Numbers', 'Polynomials', 'Pair of Linear Equations', 'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry', 'Trigonometry & Applications', 'Circles', 'Constructions', 'Surface Areas and Volumes', 'Statistics/Probability'],
        sst: ['History: Nationalism in Europe, Nationalism in India', 'Geography: Resources, Agriculture, Minerals, Industries', 'Civics: Power Sharing, Federalism, Parties, Outcomes', 'Economics: Development, Sectors, Money & Credit, Globalisation'],
        english: ['A Letter to God', 'Nelson Mandela', 'Two Stories about Flying', 'Diary of Anne Frank', 'Glimpses of India', 'Mijbil the Otter', 'Madam Rides the Bus', 'The Sermon at Benares', 'The Proposal'],
        hindi: ['पद', 'राम-लक्ष्मण-परशुराम संवाद', 'सवैया, कवित्त', 'आत्मकथ्य', 'उत्साह', 'दंतुरहित मुस्कान, फसल', 'छाया मत छूना', 'नेताजी का चश्मा', 'बालगोबिन भगत', 'लखनवी अंदाज़', 'मानवीय करुणा', 'एक कहानी यह भी', 'नौबतखाने में इबादत'],
        sanskrit: ['शुचिपर्यावरणम्', 'बुद्धिर्बलवती सदा', 'शिशुलालनम्', 'जननी तुल्यवत्सला', 'सुभाषितानि', 'सौहार्दं प्रकृतेः शोभा', 'विचित्रः साक्षी', 'सूक्तयः', 'भूकंपविभीषिका', 'अनयोक्त्यः']
    }
};

const summaryContent = {
    science: {
        'Matter and Its Properties': 'Matter is anything that has mass and occupies space. It exists in three main states: solid, liquid, and gas. Each state has distinct properties based on the arrangement and movement of particles.',
        'Light and Sound': 'Light is a form of energy that travels in waves and enables us to see. Sound is also a wave that travels through matter and enables us to hear.',
        'Living Organisms': 'Living organisms are characterized by growth, reproduction, response to environment, and metabolism. They can be classified into different kingdoms.',
        'Food and Nutrition': 'Food provides energy and nutrients essential for growth and health. A balanced diet includes carbohydrates, proteins, fats, vitamins, and minerals.',
        'Natural Resources': 'Natural resources are materials from nature that humans use. They can be renewable or non-renewable and must be conserved for future generations.',
        'Force and Motion': 'Force is a push or pull that can change the motion or shape of an object. Motion is the change in position of an object over time.',
        'Electricity and Magnetism': 'Electricity is the flow of electric charge. Magnetism is the force exerted by magnets. Both are related phenomena in physics.',
        'Chemical Reactions': 'Chemical reactions involve the breaking and forming of bonds between atoms, resulting in new substances with different properties.',
        'Human Body Systems': 'The human body consists of various systems working together: circulatory, respiratory, digestive, nervous, and excretory systems.',
        'Environmental Science': 'Environmental science studies the interactions between physical, chemical, and biological components of the environment.'
    },
    maths: {
        'Number Systems': 'Number systems include natural numbers, whole numbers, integers, rational numbers, and real numbers, each with specific properties.',
        'Algebra Basics': 'Algebra uses letters and symbols to represent numbers and quantities in formulas and equations.',
        'Geometry Fundamentals': 'Geometry deals with shapes, sizes, positions, angles, and dimensions of objects in space.',
        'Mensuration': 'Mensuration involves measuring geometric figures to find their area, perimeter, volume, and surface area.',
        'Statistics and Probability': 'Statistics deals with collection and analysis of data. Probability measures the likelihood of events occurring.',
        'Coordinate Geometry': 'Coordinate geometry uses coordinates to describe the position of points, lines, and shapes on a plane.',
        'Trigonometry': 'Trigonometry studies relationships between angles and sides of triangles using sine, cosine, and tangent ratios.',
        'Linear Equations': 'Linear equations are algebraic equations where the highest power of the variable is one.',
        'Quadratic Equations': 'Quadratic equations are polynomial equations of degree two, often solved using factoring or the quadratic formula.',
        'Circles and Constructions': 'Circle geometry studies properties of circles, while constructions involve drawing geometric figures using compass and ruler.'
    }
};

// Update progress function
async function updateProgress(subject, chapter, type, score = null) {
    try {
        const response = await fetch('/api/update_progress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                subject: subject,
                chapter: chapter,
                type: type,
                score: score
            })
        });

        const result = await response.json();

        if (result.success) {
            if (result.awarded) {
                const xpAwarded = score !== null ? score : 50;
                showToast(`Task completed! +${xpAwarded} XP earned!`, 'success');

                // Update UI stats dynamically
                const xpElement = document.querySelector('.stat-badge.xp');
                const streakElement = document.querySelector('.stat-badge.streak');
                const xpLabel = getTranslation('xpPoints');
                const streakLabel = getTranslation('dayStreak');

                if (xpElement) xpElement.innerHTML = `⭐ ${result.new_xp} ${xpLabel}`;
                if (streakElement) streakElement.innerHTML = `🔥 ${result.new_streak} ${streakLabel}`;
            } else {
                showToast(`Task reviewed! (No extra XP)`, 'info');
            }

            // Update local tracking ALWAYS on success
            if (typeof userProgress !== 'undefined') {
                if (!userProgress[subject]) userProgress[subject] = {};
                if (!userProgress[subject][chapter]) userProgress[subject][chapter] = {};
                userProgress[subject][chapter][type] = true;

                // Reload chapters to show completion
                if (typeof loadChapters === 'function') {
                    loadChapters(subject);
                }
            }
        } else {
            showToast('Failed to update progress', 'error');
        }
    } catch (error) {
        console.error('Error updating progress:', error);
        showToast('Failed to update progress', 'error');
    }
}

// Local storage utilities for offline functionality
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }
}

function getFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to read from localStorage:', error);
        return null;
    }
}

// Offline/online status handling
function handleOnlineStatus() {
    if (navigator.onLine) {
        showToast('You are back online! Data will sync automatically.', 'success');
        // Implement sync logic here
    } else {
        showToast('You are offline. Your progress will be saved locally.', 'warning');
    }
}

window.addEventListener('online', handleOnlineStatus);
window.addEventListener('offline', handleOnlineStatus);

// Initialize offline status on page load
document.addEventListener('DOMContentLoaded', function () {
    if (!navigator.onLine) {
        showToast('You are offline. Your progress will be saved locally.', 'warning');
    }
});