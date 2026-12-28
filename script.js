const lessons = [
["Project management: introduction and course overview","Who is a Project Manager? What does project management include? An overview of IT company types and the learning journey."],
["Key roles in software development","Client-side and vendor-side roles, responsibilities and collaboration across the delivery team."],
["SDLC — Software Development Life Cycle","The project life cycle, its stages and the roles involved at each stage."],
["Project documentation","Common documentation types, essential project documents and supporting materials."],
["Software development approaches","Waterfall, prototyping and iterative models; Agile, Scrum, Kanban and Scrumban."],
["Scrum framework","Scrum artifacts, sprints, Burndown Charts, KPIs and Retrospectives."],
["Stakeholder management","Who stakeholders are, how to identify them and build effective collaboration."],
["Communication management","Communication plans, common barriers, escalation and keeping people aligned."],
["Requirements gathering","What requirements are, how to collect them and which document types are used."],
["Scope management","WBS, product backlog, prioritisation, MVP, estimation techniques and unplanned work."],
["Resource and team management","Building a team, team development stages and types of project resources."],
["Team motivation","Motivation types, ways to understand individual drivers, personal goals, development plans and retention."],
["Project budgeting","Project budgets, contract types, revenue and profitability basics."],
["Schedule and time management","Time management, roadmaps, planning and delegation."],
["Quality management","What quality means in software projects, bugs and quality code."],
["Root Cause Analysis","Finding underlying causes and applying practical RCA techniques."],
["Risk management","Risk versus issue, sources of risk, response strategies and the risk register."],
["Conflict and crisis management","Conflict resolution techniques, handling aggression and conducting difficult conversations."],
["Leadership","Leadership styles and the difference between a leader and a manager."],
["KPIs and metrics","What KPIs are, essential project metrics and KPI reporting."],
["Jira and Confluence","Introduction to Atlassian products and practical use of Jira and Confluence."],
["AI for Project Managers","What AI is, where it can help project managers and practical applications."]
];
const translations = {
en:{
expTitle:"Speaking Experience",expText:"Sharing knowledge. Connecting people. Moving projects forward.",
navAbout:"About",navCourse:"Course",navSpeaking:"Speaking",navContact:"Contact",
heroEyebrow:"PROJECT MANAGEMENT · EDUCATION · SPEAKING",heroLead:"I make project management practical — for people, teams and technology businesses.",heroCourse:"Explore the course",heroSpeaking:"Book a lecture",heroNote:"Practical knowledge. Clear processes. Stronger teams.",
strip:"TURNING COMPLEX PROJECTS INTO CLEAR, MANAGEABLE WORK",aboutTitle:"People first.<br><em>Projects with purpose.</em>",aboutLead:"I’m Anastasiia — a Project Management educator and speaker focused on making management knowledge useful in real work.",aboutBody:"My approach connects frameworks and tools with the everyday challenges of IT projects: communication, planning, scope, people, risks and delivery. I create learning experiences that help turn theory into confident action.",imageCaption:"PROJECT MANAGEMENT · SPEAKING",
courseKicker:"LEARN BY DOING",learnTitle:"What You Will Learn",learn1:"Plan and structure IT projects",learn2:"Work with scope, time, budget and risks",learn3:"Lead teams and stakeholder communication",learn4:"Apply Agile, Scrum, Kanban and Waterfall",learn5:"Use Jira and Confluence in practice",learn6:"Explore practical AI use for project managers",programTitle:"Course programme",programHint:"Open a lesson to see its focus",toolsLabel:"TOOLS & APPROACHES",
speakingKicker:"FOR IT COMPANIES & TEAMS",speakingLabel:"TALKS · WORKSHOPS · GUEST LECTURES",speakingTitle:"Let’s make your<br><em>next event matter.</em>",speakingLead:"I deliver tailored lectures for IT companies on management, AI and the practices shaping modern teams.",speakingBody:"The format and topics are adapted to your audience, business context and current challenges — from a focused one-day session to a guest lecture.",speakingCta:"Discuss a lecture <span>↗</span>",contactKicker:"GET IN TOUCH",contactTitle:"Have a project<br>or an idea in mind<span>?</span>",contactLead:"Tell me what you’re working on. Let’s find the right format to learn, share and move forward.",navInvite:"GET IN TOUCH",strip2:"PROJECT MANAGEMENT IN PRACTICE",courseTitle:"Project Management<br><em>in Practice</em>",cMail:"Write a letter →",cTg:"Talk to me →",cLi:"Connect →",cYt:"Watch →",cFb:"Follow →",aboutKicker:"MY COURSES",courseLabel:"VIDEO COURSE · BASIC LEVEL",courseSummary:"A structured, practical video course on managing IT projects: 22 lessons with lifetime access. You can also take it one-to-one with the instructor.",statVideo:"video format",lessons:"lessons",statAccess:"lifetime access",statMentor:"one-to-one with the instructor available",buyCourse:"Buy the video course",buyLesson:"Buy a single lecture",certText:"At the end of the course you receive a certificate.",backTop:"BACK TO TOP ↑"
},
ua:{
expTitle:"Досвід виступів",expText:"Ділюся знаннями. Об’єдную людей. Рухаю проєкти вперед.",
navAbout:"Про мене",navCourse:"Курс",navSpeaking:"Виступи",navContact:"Контакти",
heroEyebrow:"PROJECT MANAGEMENT · ОСВІТА · ВИСТУПИ",heroLead:"Допомагаю перетворювати управління проєктами на практичні знання для людей, команд і технологічного бізнесу.",heroCourse:"Переглянути курс",heroSpeaking:"Запросити на лекцію",heroNote:"Практичні знання. Зрозумілі процеси. Сильніші команди.",
strip:"ПЕРЕТВОРЮЮ СКЛАДНІ ПРОЄКТИ НА ЗРОЗУМІЛУ ТА КЕРОВАНУ РОБОТУ",aboutTitle:"Спочатку люди.<br><em>Проєкти з метою.</em>",aboutLead:"Я Анастасія — викладачка Project Management і спікерка. Мій фокус — практичне застосування управлінських знань у реальній роботі.",aboutBody:"Я поєдную фреймворки та інструменти з повсякденними викликами IT-проєктів: комунікацією, плануванням, обсягом робіт, командою, ризиками та delivery. Створюю навчальний досвід, який допомагає перетворювати теорію на впевнені дії.",imageCaption:"PROJECT MANAGEMENT · ВИСТУПИ",
courseKicker:"НАВЧАННЯ ЧЕРЕЗ ПРАКТИКУ",learnTitle:"Чого ти навчишся",learn1:"Планувати та структурувати IT-проєкти",learn2:"Працювати з обсягом, часом, бюджетом і ризиками",learn3:"Керувати командами та комунікацією зі стейкхолдерами",learn4:"Застосовувати Agile, Scrum, Kanban і Waterfall",learn5:"Практично використовувати Jira та Confluence",learn6:"Застосовувати AI у роботі Project Manager",programTitle:"Програма курсу",programHint:"Відкрий заняття, щоб побачити тему",toolsLabel:"ІНСТРУМЕНТИ ТА ПІДХОДИ",
speakingKicker:"ДЛЯ IT-КОМПАНІЙ І КОМАНД",speakingLabel:"ВИСТУПИ · ВОРКШОПИ · ГОСТЬОВІ ЛЕКЦІЇ",speakingTitle:"Зробімо вашу<br><em>наступну подію цінною.</em>",speakingLead:"Проводжу лекції для IT-компаній на теми менеджменту, AI та практик, що формують сучасні команди.",speakingBody:"Формат і теми адаптую до аудиторії, бізнес-контексту та актуальних викликів — від одноденної сесії до гостьової лекції.",speakingCta:"Обговорити лекцію <span>↗</span>",contactKicker:"БУДЬМО НА ЗВ’ЯЗКУ",contactTitle:"Маєш проєкт<br>або ідею<span>?</span>",contactLead:"Розкажи, над чим працюєш. Знайдемо формат, щоб навчатися, ділитися досвідом і рухатися вперед.",navInvite:"ЗВ’ЯЗАТИСЯ",strip2:"PROJECT MANAGEMENT НА ПРАКТИЦІ",courseTitle:"Project Management<br><em>на практиці</em>",cMail:"Написати листа →",cTg:"Написати мені →",cLi:"Додати в контакти →",cYt:"Дивитися →",cFb:"Підписатися →",aboutKicker:"МОЇ КУРСИ",courseLabel:"ВІДЕО-КУРС · БАЗОВИЙ РІВЕНЬ",courseSummary:"Структурований практичний відео-курс з управління IT-проєктами: 22 заняття з доступом назавжди. Також курс можна пройти індивідуально з викладачем.",statVideo:"відео формат",lessons:"заняття",statAccess:"доступ назавжди",statMentor:"можна пройти з викладачем індивідуально",buyCourse:"Придбати відео-курс",buyLesson:"Придбати окрему лекцію",certText:"Наприкінці курсу Ви отримуєте сертифікат.",backTop:"НАГОРУ ↑"
}};
function renderLessons(){
 const ua=document.documentElement.lang==="uk";
 const list=document.getElementById("lessonList");
 list.innerHTML=lessons.map((l,i)=>`<div class="lesson"><button class="lesson-button" aria-expanded="false"><span class="lesson-number">${String(i+1).padStart(2,"0")}</span><span>${ua?lessonUA[i]:l[0]}</span><span class="lesson-plus">+</span></button><div class="lesson-detail">${ua?detailUA[i]:l[1]}</div></div>`).join("");
 list.querySelectorAll(".lesson-button").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.parentElement;item.classList.toggle("open");btn.setAttribute("aria-expanded",item.classList.contains("open"));}));
}
const lessonUA=[
"Project Management: знайомство з професією та планом курсу","Основні ролі у розробці програмного забезпечення","SDLC — життєвий цикл розробки ПЗ","Документація проєкту","Підходи до розробки програмного забезпечення","Фреймворк Scrum","Управління стейкхолдерами","Управління комунікаціями","Збір вимог","Управління обсягом робіт","Управління ресурсами та командою","Мотивація команди","Управління бюджетом проєкту","Управління розкладом і часом","Управління якістю","Root Cause Analysis — аналіз першопричин","Управління ризиками","Управління конфліктами та кризами","Лідерство","KPI та метрики","Jira та Confluence","AI для Project Manager"
];
const detailUA=[
"Хто такий Project Manager? Що охоплює управління проєктами? Огляд типів IT-компаній та план навчання.",
"Ролі та відповідальність зі сторони клієнта й компанії-виконавця, взаємодія команди.",
"Життєвий цикл проєкту, його етапи та ролі, залучені на кожному з них.",
"Типи документації, обов’язкові документи проєкту та додаткові матеріали.",
"Waterfall, прототипування та ітераційна модель; Agile, Scrum, Kanban і Scrumban.",
"Артефакти Scrum, спринти, Burndown Chart, KPI та Retrospective.",
"Хто такі стейкхолдери, як їх визначати та будувати ефективну співпрацю.",
"План комунікацій, типові бар’єри, ескалація та узгодженість команди.",
"Що таке вимоги, як їх збирати та які типи документів використовувати.",
"WBS, product backlog, пріоритизація, MVP, техніки оцінювання та незапланована робота.",
"Формування команди, етапи її розвитку та типи проєктних ресурсів.",
"Види мотивації, визначення індивідуальних драйверів, персональні цілі, плани розвитку й утримання команди.",
"Бюджет проєкту, типи контрактів, дохідність і прибутковість.",
"Тайм-менеджмент, roadmap, планування та делегування.",
"Поняття якості в IT-проєктах, баги та якісний код.",
"Пошук першопричин проблем і практичні техніки RCA.",
"Ризик і проблема, джерела ризиків, стратегії реагування та risk register.",
"Техніки розв’язання конфліктів, робота з агресією та складні розмови.",
"Стилі лідерства та різниця між лідером і менеджером.",
"Що таке KPI, основні метрики проєкту та KPI-звіти.",
"Знайомство з продуктами Atlassian та практичне використання Jira і Confluence.",
"Що таке AI, чим він може допомогти Project Manager та приклади практичного використання."
];
function setLanguage(lang){
 document.documentElement.lang=lang==="ua"?"uk":"en";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
 document.getElementById("langToggle").textContent=lang==="en"?"UA":"EN";
 renderLessons();localStorage.setItem("ay-lang",lang);
}
document.getElementById("langToggle").addEventListener("click",()=>setLanguage(document.documentElement.lang==="en"?"ua":"en"));
document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");document.querySelector(".theme-icon").textContent=document.body.classList.contains("dark")?"☀":"☾";localStorage.setItem("ay-theme",document.body.classList.contains("dark")?"dark":"light")});
if(localStorage.getItem("ay-theme")==="dark"){document.body.classList.add("dark");document.querySelector(".theme-icon").textContent="☀"}
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("ay-lang")==="en"?"en":"ua");
