document.addEventListener('DOMContentLoaded', () => {
    // --- Questions Data (Chapter 11: Organic Chemistry) ---
    const questions_data = [
        {"question": "The primary definition of organic compounds is:", "urdu_question": "آرگینک مرکبات کی بنیادی تعریف کیا ہے؟", "options": ["Compounds containing only carbon and hydrogen.", "Compounds obtained from minerals and rocks.", "Hydrocarbons and their derivatives.", "Compounds that contain ionic bonds."], "answer": "Hydrocarbons and their derivatives."},
        {"question": "The ability of carbon atoms to link with other carbon atoms to form long chains and large rings is called:", "urdu_question": "کاربن ایٹموں کی دوسرے کاربن ایٹموں کے ساتھ جڑ کر لمبی زنجیریں اور بڑے حلقے بنانے کی صلاحیت کیا کہلاتی ہے؟", "options": ["Polymerization", "Isomerism", "Catenation", "Hybridization"], "answer": "Catenation"},
        {"question": "Compounds that have the same molecular formula but different structural formulae are called:", "urdu_question": "وہ مرکبات جن کا سالماتی فارمولا ایک جیسا ہو لیکن ساختی فارمولے مختلف ہوں، کیا کہلاتے ہیں؟", "options": ["Polymers", "Isomers", "Allotropes", "Homologues"], "answer": "Isomers"},
        {"question": "Carbon can form multiple bonds to satisfy its:", "urdu_question": "کاربن اپنی کس خاصیت کو پورا کرنے کے لیے متعدد بانڈ بنا سکتا ہے؟", "options": ["Divalency", "Trivalency", "Tetravalency", "Hexavalency"], "answer": "Tetravalency"},
        {"question": "Naturally occurring organic compounds are obtained from:", "urdu_question": "قدرتی طور پر پائے جانے والے آرگینک مرکبات کس سے حاصل ہوتے ہیں؟", "options": ["Minerals and rocks", "Plants and animals", "Atmosphere", "Oceans"], "answer": "Plants and animals"},
        {"question": "Organic compounds with non-polar linkages are generally soluble in:", "urdu_question": "غیر پولر لنکیجز والے آرگینک مرکبات عام طور پر کس میں حل پذیر ہوتے ہیں؟", "options": ["Water", "Acids", "Organic solvents (like alcohol)", "Bases"], "answer": "Organic solvents (like alcohol)"},
        {"question": "Animals synthesize which two main groups of organic compounds?", "urdu_question": "جانور آرگینک مرکبات کے کن دو اہم گروہوں کو ترکیب کرتے ہیں؟", "options": ["Carbohydrates and vitamins", "Proteins and fats", "Minerals and water", "Fibers and dyes"], "answer": "Proteins and fats"},
        {"question": "Dead plants buried under Earth’s crust are converted to coal, petroleum, and gas through:", "urdu_question": "زمین کی پرت کے نیچے دفن مردہ پودے بائیو کیمیکل عمل کے ذریعے کوئلہ، پٹرولیم، اور گیس میں تبدیل ہوتے ہیں:", "options": ["Combustion", "Dehydration", "Biochemical processes", "Oxidation"], "answer": "Biochemical processes"},
        {"question": "The conversion of wood into coal is called:", "urdu_question": "لکڑی کو کوئلے میں تبدیل کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Combustion", "Carbonization", "Fermentation", "Decomposition"], "answer": "Carbonization"},
        {"question": "Which type of coal has about 90% carbon content and is used in industry?", "urdu_question": "کون سی قسم کے کوئلے میں تقریباً 90% کاربن ہوتا ہے اور اسے صنعت میں استعمال کیا جاتا ہے؟", "options": ["Peat", "Lignite", "Bituminous", "Anthracite"], "answer": "Anthracite"},
        {"question": "What is destructive distillation of coal?", "urdu_question": "کوئلے کی تباہ کن ڈسٹلیشن کیا ہے؟", "options": ["Heating coal in presence of air", "Strong heating of coal in absence of air", "Boiling coal with water", "Cooling coal to low temperatures"], "answer": "Strong heating of coal in absence of air"},
        {"question": "Coke is primarily made up of ___ carbon.", "urdu_question": "کوک بنیادی طور پر ___ کاربن سے بنا ہوتا ہے۔", "options": ["70%", "80%", "90%", "98%"], "answer": "98%"},
        {"question": "The process of separating different components of petroleum is called:", "urdu_question": "پٹرولیم کے مختلف اجزاء کو الگ کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Destructive distillation", "Fractional distillation", "Cracking", "Polymerization"], "answer": "Fractional distillation"},
        {"question": "The main component of natural gas, about 85%, is:", "urdu_question": "قدرتی گیس کا بنیادی جزو، تقریباً 85%، کیا ہے؟", "options": ["Ethane", "Propane", "Butane", "Methane"], "answer": "Methane"},
        {"question": "Compounds that contain carbon and hydrogen only are called:", "urdu_question": "وہ مرکبات جن میں صرف کاربن اور ہائیڈروجن ہوتے ہیں، کیا کہلاتے ہیں؟", "options": ["Alcohols", "Hydrocarbons", "Carboxylic acids", "Ethers"], "answer": "Hydrocarbons"},
        {"question": "Aromatic compounds are compounds that contain at least one ___ ring.", "urdu_question": "خوشبودار مرکبات وہ مرکبات ہیں جن میں کم از کم ایک ___ رنگ ہوتا ہے۔", "options": ["Saturated", "Six-carbon benzene", "Four-carbon", "Open-chain"], "answer": "Six-carbon benzene"},
        {"question": "An atom or group of atoms that imparts characteristic properties to an organic compound is called a:", "urdu_question": "ایک ایٹم یا ایٹموں کا گروہ جو ایک آرگینک مرکب کو خاص خصوصیات عطا کرتا ہے، کیا کہلاتا ہے؟", "options": ["Radical", "Isomer", "Functional group", "Polymer"], "answer": "Functional group"},
        {"question": "Alkanes are also known as:", "urdu_question": "الکینز کو بھی کہا جاتا ہے؟", "options": ["Olefins", "Paraffins", "Acetylenes", "Aromatics"], "answer": "Paraffins"},
        {"question": "The simplest alkene is ethene having the formula:", "urdu_question": "سب سے سادہ الکین ایتھین ہے جس کا فارمولا ہے:", "options": ["CH4", "C2H2", "C2H4", "C3H6"], "answer": "C2H4"},
        {"question": "Which test is used to identify unsaturation in alkenes and alkynes?", "urdu_question": "الکینز اور الکائنز میں غیر سیر شدگی کی شناخت کے لیے کون سا ٹیسٹ استعمال کیا جاتا ہے؟", "options": ["Litmus test", "Fehling's test", "Baeyer's test (KMnO4 solution)", "pH test"], "answer": "Baeyer's test (KMnO4 solution)"},
        {"question": "Which element is an essential constituent of all organic compounds?", "urdu_question": "تمام آرگینک مرکبات کا لازمی جزو کون سا عنصر ہے؟", "options": ["Oxygen", "Hydrogen", "Nitrogen", "Carbon"], "answer": "Carbon"},
        {"question": "Which of the following is NOT a reason for the diversity and magnitude of organic compounds?", "urdu_question": "مندرجہ ذیل میں سے کون سا آرگینک مرکبات کی تنوع اور وسعت کی وجہ نہیں ہے؟", "options": ["Catenation", "Isomerism", "High melting points", "Multiple bonding"], "answer": "High melting points"},
        {"question": "What are the two basic conditions for an element to exhibit catenation?", "urdu_question": "کسی عنصر کے لیے کیٹینیشن ظاہر کرنے کی دو بنیادی شرائط کیا ہیں؟", "options": ["Valency one and strong bonds with oxygen", "Valency two or greater and stronger bonds with its own atoms", "High electronegativity and low melting point", "Metallic character and good conductivity"], "answer": "Valency two or greater and stronger bonds with its own atoms"},
        {"question": "How many isomers does the molecular formula C5H12 have?", "urdu_question": "سالماتی فارمولا C5H12 کے کتنے آئسومر ہوتے ہیں؟", "options": ["1", "2", "3", "4"], "answer": "3"},
        {"question": "Which of the following contains a triple covalent bond between carbon atoms?", "urdu_question": "مندرجہ ذیل میں سے کس میں کاربن ایٹموں کے درمیان ایک ٹرپل کوویلنٹ بانڈ ہوتا ہے؟", "options": ["Ethane", "Ethylene", "Acetylene", "Methane"], "answer": "Acetylene"},
        {"question": "Organic compounds primarily contain which type of bonds?", "urdu_question": "آرگینک مرکبات بنیادی طور پر کس قسم کے بانڈز پر مشتمل ہوتے ہیں؟", "options": ["Ionic bonds", "Metallic bonds", "Covalent bonds", "Hydrogen bonds"], "answer": "Covalent bonds"},
        {"question": "Due to covalent bonds, organic compounds are generally ___ conductors of electricity.", "urdu_question": "کوویلنٹ بانڈز کی موجودگی کی وجہ سے، آرگینک مرکبات عام طور پر بجلی کے ___ موصل ہوتے ہیں۔", "options": ["Good", "Very good", "Poor", "Excellent"], "answer": "Poor"},
        {"question": "Compared to inorganic compounds, organic compounds generally have:", "urdu_question": "غیر آرگینک مرکبات کے مقابلے میں، آرگینک مرکبات عام طور پر کیا رکھتے ہیں؟", "options": ["High melting and boiling points", "Low melting and boiling points", "High electrical conductivity", "High stability"], "answer": "Low melting and boiling points"},
        {"question": "Proteins are found in:", "urdu_question": "پروٹینز کس میں پائے جاتے ہیں؟", "options": ["Milk and butter", "Coal and petroleum", "Meat, mutton, chicken, and eggs", "Fruits and vegetables"], "answer": "Meat, mutton, chicken, and eggs"},
        {"question": "Which product of destructive distillation is a thick black liquid with over 200 compounds?", "urdu_question": "تباہ کن ڈسٹلیشن کا کون سا پروڈکٹ 200 سے زائد مرکبات کے ساتھ ایک گاڑھا سیاہ مائع ہے؟", "options": ["Coal Gas", "Ammonical Liquor", "Coal Tar", "Coke"], "answer": "Coal Tar"},
        {"question": "The pitch obtained from coal tar is used for:", "urdu_question": "کوئلہ ٹار سے حاصل ہونے والی پچ کس لیے استعمال ہوتی ہے؟", "options": ["Fertilizers", "Fuel", "Surfacing roads", "Making plastics"], "answer": "Surfacing roads"},
        {"question": "Coke is mainly used as a ___ in metallurgy.", "urdu_question": "کوک بنیادی طور پر میٹالرجی میں ___ کے طور پر استعمال ہوتا ہے۔", "options": ["Fuel", "Solvent", "Reducing agent", "Oxidizing agent"], "answer": "Reducing agent"},
        {"question": "Which petroleum fraction is used as a laboratory solvent?", "urdu_question": "پٹرولیم کا کون سا فریکشن لیبارٹری میں سالوینٹ کے طور پر استعمال ہوتا ہے؟", "options": ["Gasoline", "Petroleum Ether", "Diesel Oil", "Kerosene"], "answer": "Petroleum Ether"},
        {"question": "Compressed Natural Gas (CNG) is used as:", "urdu_question": "کمپریسڈ نیچرل گیس (CNG) کس کے طور پر استعمال ہوتی ہے؟", "options": ["A solvent", "A fertilizer", "An automobile fuel", "A raw material for plastic"], "answer": "An automobile fuel"},
        {"question": "Which of the following is a heterocyclic compound?", "urdu_question": "مندرجہ ذیل میں سے کون سا ایک ہیٹروسائیکلک مرکب ہے؟", "options": ["Benzene", "Cyclohexane", "Pyridine", "n-Hexane"], "answer": "Pyridine"},
        {"question": "Alkanes belong to which class of hydrocarbons?", "urdu_question": "الکینز ہائیڈرو کاربنز کی کس کلاس سے تعلق رکھتے ہیں؟", "options": ["Saturated", "Unsaturated", "Aromatic", "Cyclic"], "answer": "Saturated"},
        {"question": "Which functional group defines an aldehyde?", "urdu_question": "کون سا فنکشنل گروپ ایک ایلڈیہائیڈ کی تعریف کرتا ہے؟", "options": ["-OH", "-COOH", "-CHO", "-CO-"], "answer": "-CHO"},
        {"question": "The first four members of the alkane series are in which state?", "urdu_question": "الکین سیریز کے پہلے چار ارکان کس حالت میں ہیں؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Gas"},
        {"question": "Why are alkanes insoluble in water?", "urdu_question": "الکینز پانی میں کیوں ناقابل حل ہیں؟", "options": ["They are polar", "They form hydrogen bonds", "They are nonpolar", "They are too dense"], "answer": "They are nonpolar"},
        {"question": "Alkenes are also known by what other name?", "urdu_question": "الکینز کو اور کس نام سے جانا جاتا ہے؟", "options": ["Paraffins", "Acetylenes", "Aromatics", "Olefins"], "answer": "Olefins"},
        {"question": "The process of adding molecular hydrogen to an alkene is called:", "urdu_question": "ایک الکین میں مالیکیولر ہائیڈروجن شامل کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Halogenation", "Hydrogenation", "Hydration", "Dehydration"], "answer": "Hydrogenation"},
        {"question": "The general formula CnH2n-2 represents which class of hydrocarbons?", "urdu_question": "عمومی فارمولا CnH2n-2 ہائیڈرو کاربنز کی کس کلاس کی نمائندگی کرتا ہے؟", "options": ["Alkanes", "Alkenes", "Alkynes", "Cycloalkanes"], "answer": "Alkynes"},
        {"question": "What is the common name for ethyne?", "urdu_question": "ایتھائن کا عام نام کیا ہے؟", "options": ["Ethene", "Propylene", "Acetylene", "Butylene"], "answer": "Acetylene"},
        {"question": "Carbon black, used in printer's ink, is obtained from:", "urdu_question": "کاربن بلیک، جو پرنٹر کی سیاہی میں استعمال ہوتا ہے، کس سے حاصل کیا جاتا ہے؟", "options": ["Coal", "Methane", "Petroleum", "Wood"], "answer": "Methane"},
        {"question": "The Vital Force Theory stated that organic compounds could only be synthesized by:", "urdu_question": "وائٹل فورس تھیوری کے مطابق آرگینک مرکبات صرف کس سے بنائے جا سکتے تھے؟", "options": ["Chemists in labs", "Industrial processes", "Living organisms", "High temperatures"], "answer": "Living organisms"},
        {"question": "Who synthesized urea from an inorganic compound, disproving the Vital Force Theory?", "urdu_question": "کس نے ایک غیر نامیاتی مرکب سے یوریا بنا کر وائٹل فورس تھیوری کو غلط ثابت کیا؟", "options": ["Berzelius", "Wohler", "Lavoisier", "Kolbe"], "answer": "Wohler"},
        {"question": "The main reason for the large number of organic compounds is:", "urdu_question": "آرگینک مرکبات کی بڑی تعداد کی بنیادی وجہ کیا ہے؟", "options": ["Their high reactivity", "Their ionic nature", "The unique properties of carbon", "Their presence in nature"], "answer": "The unique properties of carbon"},
        {"question": "Which of these is a straight-chain alkane?", "urdu_question": "ان میں سے کون سا ایک سیدھی زنجیر والا الکین ہے؟", "options": ["Isobutane", "Neopentane", "n-Butane", "Cyclobutane"], "answer": "n-Butane"},
        {"question": "The functional group for a ketone is:", "urdu_question": "ایک کیٹون کا فنکشنل گروپ کیا ہے؟", "options": ["-CHO", "-COOH", "-CO-", "-OH"], "answer": "-CO-"},
        {"question": "What is the primary source of gasoline (petrol)?", "urdu_question": "گیسولین (پٹرول) کا بنیادی ذریعہ کیا ہے؟", "options": ["Coal", "Natural Gas", "Petroleum", "Plants"], "answer": "Petroleum"},
        {"question": "Bituminous coal is commonly used as:", "urdu_question": "بٹومینس کوئلہ عام طور پر کس طور پر استعمال ہوتا ہے؟", "options": ["Industrial fuel", "Household coal", "A source for coke", "In power stations"], "answer": "Household coal"},
        {"question": "The process of cracking is used to:", "urdu_question": "کریکنگ کا عمل کس لیے استعمال ہوتا ہے؟", "options": ["Break large hydrocarbons into smaller ones", "Combine small hydrocarbons into larger ones", "Purify petroleum", "Extract petroleum"], "answer": "Break large hydrocarbons into smaller ones"},
        {"question": "Which of these is an example of an ester?", "urdu_question": "ان میں سے کون سا ایک ایسٹر کی مثال ہے؟", "options": ["Acetic acid", "Ethanol", "Ethyl acetate", "Acetone"], "answer": "Ethyl acetate"},
        {"question": "The pleasant, fruity smell is a characteristic of which class of compounds?", "urdu_question": "خوشگوار، پھل جیسی بو مرکبات کی کس کلاس کی خصوصیت ہے؟", "options": ["Alcohols", "Aldehydes", "Esters", "Carboxylic acids"], "answer": "Esters"},
        {"question": "Which of these is NOT a fossil fuel?", "urdu_question": "ان میں سے کون سا ایک فوسل فیول نہیں ہے؟", "options": ["Coal", "Petroleum", "Natural Gas", "Wood"], "answer": "Wood"},
        {"question": "The structure of benzene is best described as a:", "urdu_question": "بینزین کی ساخت کو بہترین طور پر کس طرح بیان کیا جا سکتا ہے؟", "options": ["Straight chain", "Branched chain", "Six-membered ring with alternating double bonds", "Cyclic alkane"], "answer": "Six-membered ring with alternating double bonds"},
        {"question": "Organic chemistry is central to the study of:", "urdu_question": "آرگینک کیمسٹری کس کے مطالعہ کے لیے مرکزی حیثیت رکھتی ہے؟", "options": ["Metals and minerals", "Life and its processes", "Salts and bases", "Nuclear reactions"], "answer": "Life and its processes"},
        {"question": "Which type of formula shows the exact arrangement of atoms in a molecule?", "urdu_question": "کس قسم کا فارمولا ایک مالیکیول میں ایٹموں کی عین ترتیب کو ظاہر کرتا ہے؟", "options": ["Molecular Formula", "Empirical Formula", "Structural Formula", "Condensed Formula"], "answer": "Structural Formula"},
        {"question": "What is the molecular formula for Butane?", "urdu_question": "بیوٹین کا مالیکیولر فارمولا کیا ہے؟", "options": ["C₃H₈", "C₄H₁₀", "C₅H₁₂", "C₄H₈"], "answer": "C₄H₁₀"},
        {"question": "The first organic compound synthesized in a lab was:", "urdu_question": "لیب میں بنایا گیا پہلا آرگینک مرکب کون سا تھا؟", "options": ["Acetic Acid", "Methane", "Urea", "Benzene"], "answer": "Urea"}
    ];


    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startBtn = document.getElementById('start-btn');
    const nameEntry = document.getElementById('name_entry');
    const phoneEntry = document.getElementById('phone_entry');
    const welcomeMessage = document.getElementById('welcome-message');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = optionsContainer.getElementsByClassName('option-btn');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let shuffledQuestions = [];
    let questionTimer;

    // --- Functions ---

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (userName === "" || phoneNumber === "") {
            alert("Please enter both your name and phone number.");
            return;
        }

        loginScreen.style.display = 'none';
        quizScreen.style.display = 'flex';
        welcomeMessage.textContent = `Welcome, ${userName}!`;
        
        // Reset and start quiz
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        scoreLabel.textContent = `Score: 0`;
        
        // Shuffle all questions and take the first 60 for the quiz
        let allQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        shuffledQuestions = allQuestions.slice(0, 60);
        
        displayQuestion();
    }

    function displayQuestion() {
        // Clear previous feedback and styles
        feedbackLabel.textContent = '';
        feedbackLabel.className = '';
        Array.from(optionButtons).forEach(btn => {
            btn.disabled = false;
            btn.className = 'option-btn';
        });

        if (currentQuestionIndex >= shuffledQuestions.length) {
            showFinalResults();
            return;
        }

        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const qData = shuffledQuestions[currentQuestionIndex];
        
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const options = [...qData.options].sort(() => Math.random() - 0.5);
        for (let i = 0; i < optionButtons.length; i++) {
            optionButtons[i].textContent = options[i];
            optionButtons[i].onclick = () => checkAnswer(options[i]);
        }
    }

    function checkAnswer(selectedOption) {
        clearTimeout(questionTimer);
        Array.from(optionButtons).forEach(btn => btn.disabled = true);

        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedOption === correctAnswer) {
            score += 5;
            correctAnswersCount++;
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.className = 'correct';
        } else {
            incorrectAnswersCount++;
            feedbackLabel.textContent = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackLabel.className = 'wrong';
        }
        
        // Highlight answers
        Array.from(optionButtons).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedOption) {
                btn.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        questionTimer = setTimeout(nextQuestion, 3000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQuestions = shuffledQuestions.length;
        const totalPossibleScore = totalQuestions * 5;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalPossibleScore}\n` +
                        `تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔`;
        alert(message);
        
        // Go back to login screen
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'block';
    }

    function showRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${attempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentage.toFixed(2)}%`;
        
        recordModal.style.display = 'block';
    }

    function printRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `--------------------------\n` +
            `Chapter: Organic Chemistry\n` +
            `Questions Attempted: ${attempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Final Score: ${score}\n` +
            `Percentage: ${percentage.toFixed(2)}%\n` +
            `--------------------------\n`;
            
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${userName}_OrganicChemistry_Record.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    }


    // --- Event Listeners ---
    const startButton = document.getElementById('start-btn');
    if (startButton) {
        startButton.addEventListener('click', startQuiz);
    }
    
    viewRecordBtn.addEventListener('click', showRecord);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});