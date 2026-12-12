
const availableClasses = [3, 6, 8];

const classSubjects = {
    3: [
        { name: "Mathematics", icon: "∑", available: true },
        { name: "Environmental Studies (EVS)", icon: "♧", available: false },
        { name: "Kannada – First Language", icon: "ಕ", available: false },
        { name: "Kannada – Second Language", icon: "ಕ", available: false },
        { name: "English – First Language", icon: "A", available: false },
        { name: "English – Second Language", icon: "A", available: false }
    ],

    6: [
        { name: "Mathematics", icon: "∑", available: true },
        { name: "Science", icon: "⚛", available: false },
        { name: "Social Science", icon: "◎", available: false },
        { name: "Kannada", icon: "ಕ", available: false },
        { name: "English", icon: "A", available: false },
        { name: "Hindi", icon: "अ", available: false }
    ],

    8: [
        { name: "Mathematics", icon: "∑", available: true },
        { name: "Science", icon: "⚛", available: false },
        { name: "Social Science", icon: "◎", available: false },
        { name: "Kannada", icon: "ಕ", available: false },
        { name: "English", icon: "A", available: false },
        { name: "Hindi", icon: "अ", available: false }
    ]
};

let selectedClass = null;

// PAGE NAVIGATION

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function goHome() {
    showPage("homePage");
    updateNavigation("home");
}

function showStandards() {
    renderStandards();
    showPage("standardsPage");
    updateNavigation("explore");
}

function showSubjects(classNumber) {
    selectedClass = classNumber;

    document.getElementById("selectedClassTitle").textContent =
        `Class ${classNumber}`;

    document.getElementById("subjectBreadcrumb").textContent =
        `Class ${classNumber}`;

    renderSubjects(classNumber);
    showPage("subjectsPage");
    updateNavigation("explore");
}

function updateNavigation(activeItem) {
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    if (activeItem === "home") {
        document.querySelectorAll(".nav-link")[0].classList.add("active");
    } else {
        document.querySelectorAll(".nav-link")[1].classList.add("active");
    }
}

// STANDARD SELECTION

function renderStandards() {
    const grid = document.getElementById("standardsGrid");
    grid.innerHTML = "";

    for (let number = 1; number <= 10; number++) {
        const isAvailable = availableClasses.includes(number);

        const card = document.createElement("button");
        card.type = "button";

        card.className = isAvailable
            ? "standard-card available"
            : "standard-card coming-soon";

        card.innerHTML = `
            <div class="standard-number">${String(number).padStart(2, "0")}</div>
            <div class="standard-label">Standard ${number}</div>
            <div class="standard-status">
                <span class="status-dot"></span>
                ${isAvailable ? "AVAILABLE" : "COMING SOON"}
            </div>
        `;

        if (isAvailable) {
            card.addEventListener("click", () => showSubjects(number));
        } else {
            card.disabled = true;
            card.setAttribute("aria-label", `Class ${number}, coming soon`);
        }

        grid.appendChild(card);
    }
}

// SUBJECT SELECTION

function renderSubjects(classNumber) {
    const grid = document.getElementById("subjectsGrid");
    const subjects = classSubjects[classNumber] || [];

    grid.innerHTML = "";

    subjects.forEach(subject => {
        const card = document.createElement("button");
        card.type = "button";

        card.className = subject.available
            ? "subject-card available"
            : "subject-card coming-soon";

        card.innerHTML = `
            <div class="subject-icon">${subject.icon}</div>
            <div class="subject-name">${subject.name}</div>
            <div class="subject-status">
                ${subject.available ? "AVAILABLE TO EXPLORE →" : "COMING SOON"}
            </div>
        `;

        if (subject.available) {
            card.addEventListener("click", () => {
                // Chapter selection will be connected in Checkpoint 2.
                showChapters(classNumber);
            });
        } else {
            card.disabled = true;
        }

        grid.appendChild(card);
    });
}

// INITIALISE APPLICATION

document.addEventListener("DOMContentLoaded", () => {
    renderStandards();
    goHome();
});

// ==========================================
// VIDYASETU - CHAPTER SELECTION
// ==========================================

const chapterData = {
    3: {
        book: "Mathematics Textbook cum Workbook",
        parts: [
            {
                name: "Part 1",
                chapters: [
                    { name: "Shapes", active: true },
                    { name: "Numbers", active: false },
                    { name: "Addition", active: true },
                    { name: "Subtraction", active: false },
                    { name: "Multiplication", active: false }
                ]
            },
            {
                name: "Part 2",
                chapters: [
                    { name: "Division", active: false },
                    { name: "Mental Arithmetic", active: false },
                    { name: "Fractional Numbers", active: false },
                    { name: "Money", active: false },
                    { name: "Measurement, Weight – Measuring Time", active: false },
                    { name: "Data Handling", active: false },
                    { name: "Patterns", active: false }
                ]
            }
        ]
    },

    6: {
        book: "Ganita Prakash",
        parts: [
            {
                name: "Part 1",
                chapters: [
                    { name: "Patterns in Mathematics", active: false },
                    { name: "Lines and Angles", active: true },
                    { name: "Number Play", active: false },
                    { name: "Data Handling and Representation", active: false },
                    { name: "Prime Time", active: false }
                ]
            },
            {
                name: "Part 2",
                chapters: [
                    { name: "Perimeter and Area", active: false },
                    { name: "Fractions", active: true },
                    { name: "Playing with Constructions", active: false },
                    { name: "Symmetry", active: false },
                    { name: "The Other Side of Zero", active: false }
                ]
            }
        ]
    },

    8: {
        book: "Ganita Prakash",
        parts: [
            {
                name: "Part 1",
                chapters: [
                    { name: "A Square and a Cube", active: false },
                    { name: "Power Play", active: false },
                    { name: "A Story of Numbers", active: false },
                    { name: "Quadrilaterals", active: false },
                    { name: "Number Play", active: false },
                    { name: "We Distribute, Yet Things Multiply", active: false },
                    { name: "Proportional Reasoning – 1", active: false }
                ]
            },
            {
                name: "Part 2",
                chapters: [
                    { name: "Fractions in Disguise", active: false },
                    { name: "The Baudhayana – Pythagoras Theorem", active: true },
                    { name: "Proportional Reasoning – 2", active: false },
                    { name: "Exploring Some Geometric Themes", active: false },
                    { name: "Tales by Dots, Bars and Lines", active: false },
                    { name: "Algebra Play", active: false },
                    { name: "Area", active: true }
                ]
            }
        ]
    }
};
// ==========================================
// VIDYASETU - TOPIC DATA
// ==========================================

const topicData = {
    3: {
        "Shapes": [
            {
                name: "Two-Dimensional (2D) Shapes",
                description: "Explore flat shapes, their sides, corners and properties.",
                available: true
            },
            {
                name: "Three-Dimensional (3D) Shapes",
                description: "Discover solid shapes and understand their features.",
                available: true
            }
        ],

        "Addition": [
            {
                name: "Addition Without Carrying",
                description: "Learn to add numbers using place value.",
                available: true
            },
            {
                name: "Addition With Carrying",
                description: "Understand addition through regrouping.",
                available: true
            }
        ]
    }
};

// Stores the currently selected chapter
let selectedChapter = "";


// Open the chapter selection page
function showChapters(classNumber) {
    selectedClass = Number(classNumber);

    const data = chapterData[selectedClass];

    if (!data) {
        alert("Chapter content is coming soon!");
        return;
    }

    document.getElementById("chapterClassTitle").textContent =
        `Class ${selectedClass} Mathematics`;

    document.getElementById("chapterBookTitle").textContent =
        data.book;

    renderChapters(selectedClass);
    showPage("chaptersPage");
    updateNavigation("standards");
}


// Display Part 1 and Part 2
function renderChapters(classNumber) {
    const container = document.getElementById("chaptersGrid");
    const data = chapterData[classNumber];

    container.innerHTML = "";

    data.parts.forEach((part, partIndex) => {
        const partSection = document.createElement("div");
        partSection.className = "chapter-part";

        const heading = document.createElement("div");
        heading.className = "chapter-part-heading";
        heading.innerHTML = `
            <div>
                <span class="chapter-part-label">MATHEMATICS</span>
                <h2>${part.name}</h2>
            </div>
            <span class="chapter-count">
                ${part.chapters.length} Chapters
            </span>
        `;

        const grid = document.createElement("div");
        grid.className = "chapter-grid";

        part.chapters.forEach((chapter, index) => {
            const card = document.createElement("button");

            card.type = "button";
            card.className = chapter.active
                ? "chapter-card available"
                : "chapter-card coming-soon";

            card.disabled = !chapter.active;

            card.innerHTML = `
                <span class="chapter-number">
                    ${(partIndex === 0 ? 0 : data.parts[0].chapters.length) + index + 1}
                </span>

                <span class="chapter-info">
                    <strong>${chapter.name}</strong>
                    <small>
                        ${chapter.active
                            ? "Available for Demo"
                            : "Coming Soon"}
                    </small>
                </span>

                <span class="chapter-arrow">
                    ${chapter.active ? "→" : "🔒"}
                </span>
            `;

            if (chapter.active) {
                card.addEventListener("click", () => {
                    showTopics(selectedClass, chapter.name);
                });
            }

            grid.appendChild(card);
        });

        partSection.appendChild(heading);
        partSection.appendChild(grid);
        container.appendChild(partSection);
    });
}
// ==========================================
// VIDYASETU - TOPIC SELECTION
// ==========================================

function showTopics(classNumber, chapterName) {

    selectedClass = classNumber;
    selectedChapter = chapterName;

    document.getElementById("topicClassTitle").textContent =
        `Class ${classNumber} Mathematics`;

    document.getElementById("topicChapterTitle").textContent =
        chapterName;

    renderTopics();

    showPage("topicsPage");
    updateNavigation("standards");
}

// Render topics for the selected chapter
function renderTopics() {

    const topicsGrid = document.getElementById("topicsGrid");

    const classTopics = topicData[selectedClass];
    const selectedTopics = classTopics
        ? classTopics[selectedChapter]
        : null;

    // If topics are not yet added for this chapter
    if (!selectedTopics || selectedTopics.length === 0) {

        topicsGrid.innerHTML = `
            <div class="topics-coming-soon">
                <div class="coming-soon-icon">📚</div>

                <h2>Topics Coming Soon!</h2>

                <p>
                    We are preparing the textbook-based topics
                    for this chapter. They will be available soon.
                </p>

                <span>Thank you for your patience!</span>
            </div>
        `;

        return;
    }

    // Display available topics
    topicsGrid.innerHTML = `
        <div class="topic-grid">
            ${selectedTopics.map((topic, index) => `
                <button
                    class="topic-card ${topic.available ? "available" : "coming-soon"}"
                    ${topic.available
                        ? `onclick="openTopic('${topic.name.replace(/'/g, "\\'")}')"`
                        : "disabled"}
                >

                    <div class="topic-number">
                        ${String(index + 1).padStart(2, "0")}
                    </div>

                    <div class="topic-info">
                        <strong>${topic.name}</strong>
                        <p>${topic.description}</p>

                        <small>
                            ${topic.available
                                ? "AVAILABLE NOW"
                                : "COMING SOON"}
                        </small>
                    </div>

                    <span class="topic-arrow">
                        ${topic.available ? "→" : "🔒"}
                    </span>

                </button>
            `).join("")}
        </div>
    `;
}
// ==========================================
// VIDYASETU - LEARNING MODULE DATA
// ==========================================

const lessonData = {

    "Two-Dimensional (2D) Shapes": {

        title: "Two-Dimensional (2D) Shapes",

        learn: {
            en: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">INTRODUCTION</span>
                    <h2>What are 2D Shapes?</h2>
                    <p>
                        Two-dimensional shapes are flat shapes.
                        They have two dimensions: length and breadth.
                        They do not have thickness.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>Remember:</strong>
                    2D shapes are flat figures that can be drawn on a
                    piece of paper.
                </div>

                <h3>Some Common 2D Shapes</h3>

                <div class="shape-learning-grid">
                    <div class="shape-learning-card">
                        <div class="shape-visual triangle-visual"></div>
                        <strong>Triangle</strong>
                        <p>3 sides and 3 corners</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual square-visual"></div>
                        <strong>Square</strong>
                        <p>4 sides and 4 corners</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual rectangle-visual"></div>
                        <strong>Rectangle</strong>
                        <p>4 sides and 4 corners</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual circle-visual"></div>
                        <strong>Circle</strong>
                        <p>A round, curved shape</p>
                    </div>
                </div>

                <h3>Sides, Corners and Diagonals</h3>
                <ul class="lesson-list">
                    <li>A <strong>side</strong> is a straight boundary of a shape.</li>
                    <li>A <strong>corner</strong> is where two sides meet.</li>
                    <li>A <strong>diagonal</strong> joins two opposite corners of a shape.</li>
                </ul>

                <div class="lesson-highlight">
                    <strong>Textbook reminder:</strong>
                    A triangle has 3 sides and 3 corners.
                    A quadrilateral has 4 sides, 4 corners and 2 diagonals.
                </div>
            `,

            kn: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">ಪರಿಚಯ</span>
                    <h2>2D ಆಕಾರಗಳು ಎಂದರೇನು?</h2>
                    <p>
                        ಎರಡು ಆಯಾಮದ ಆಕಾರಗಳು ಸಮತಟ್ಟಾದ ಆಕಾರಗಳಾಗಿವೆ.
                        ಇವು ಉದ್ದ ಮತ್ತು ಅಗಲ ಎಂಬ ಎರಡು ಆಯಾಮಗಳನ್ನು ಹೊಂದಿರುತ್ತವೆ.
                        ಇವುಗಳಿಗೆ ದಪ್ಪ ಇರುವುದಿಲ್ಲ.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>ನೆನಪಿಡಿ:</strong>
                    ಕಾಗದದ ಮೇಲೆ ಚಿತ್ರಿಸಬಹುದಾದ ಸಮತಟ್ಟಾದ ಆಕಾರಗಳನ್ನು
                    2D ಆಕಾರಗಳು ಎಂದು ಕರೆಯುತ್ತೇವೆ.
                </div>

                <h3>ಕೆಲವು ಸಾಮಾನ್ಯ 2D ಆಕಾರಗಳು</h3>

                <div class="shape-learning-grid">
                    <div class="shape-learning-card">
                        <div class="shape-visual triangle-visual"></div>
                        <strong>ತ್ರಿಭುಜ</strong>
                        <p>3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳು</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual square-visual"></div>
                        <strong>ಚೌಕ</strong>
                        <p>4 ಬದಿಗಳು ಮತ್ತು 4 ಮೂಲೆಗಳು</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual rectangle-visual"></div>
                        <strong>ಆಯತ</strong>
                        <p>4 ಬದಿಗಳು ಮತ್ತು 4 ಮೂಲೆಗಳು</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="shape-visual circle-visual"></div>
                        <strong>ವೃತ್ತ</strong>
                        <p>ದುಂಡಾದ ಬಾಗಿದ ಆಕಾರ</p>
                    </div>
                </div>

                <h3>ಬದಿಗಳು, ಮೂಲೆಗಳು ಮತ್ತು ಕರ್ಣಗಳು</h3>
                <ul class="lesson-list">
                    <li><strong>ಬದಿ:</strong> ಆಕಾರದ ನೇರ ಗಡಿಯನ್ನು ಬದಿ ಎನ್ನುತ್ತೇವೆ.</li>
                    <li><strong>ಮೂಲೆ:</strong> ಎರಡು ಬದಿಗಳು ಸೇರುವ ಸ್ಥಳವನ್ನು ಮೂಲೆ ಎನ್ನುತ್ತೇವೆ.</li>
                    <li><strong>ಕರ್ಣ:</strong> ಆಕಾರದ ವಿರುದ್ಧ ಮೂಲೆಗಳನ್ನು ಜೋಡಿಸುವ ರೇಖೆಯನ್ನು ಕರ್ಣ ಎನ್ನುತ್ತೇವೆ.</li>
                </ul>

                <div class="lesson-highlight">
                    <strong>ಪಠ್ಯಪುಸ್ತಕದ ನೆನಪಿನ ಅಂಶ:</strong>
                    ತ್ರಿಭುಜಕ್ಕೆ 3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳಿವೆ.
                    ಚತುರ್ಭುಜಕ್ಕೆ 4 ಬದಿಗಳು, 4 ಮೂಲೆಗಳು ಮತ್ತು 2 ಕರ್ಣಗಳಿವೆ.
                </div>
            `
        },

        examples: {
            en: `
                <h2>Let's Solve Together</h2>

                <div class="worked-example">
                    <span class="example-number">EXAMPLE 1</span>
                    <h3>How many sides does a triangle have?</h3>
                    <p><strong>Step 1:</strong> Remember the shape of a triangle.</p>
                    <p><strong>Step 2:</strong> Count its straight sides.</p>
                    <div class="example-answer">Answer: 3 sides</div>
                </div>

                <div class="worked-example">
                    <span class="example-number">EXAMPLE 2</span>
                    <h3>How many diagonals does a quadrilateral have?</h3>
                    <p><strong>Step 1:</strong> A quadrilateral has 4 corners.</p>
                    <p><strong>Step 2:</strong> Join opposite corners.</p>
                    <div class="example-answer">Answer: 2 diagonals</div>
                </div>
            `,

            kn: `
                <h2>ಒಟ್ಟಿಗೆ ಬಿಡಿಸೋಣ</h2>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 1</span>
                    <h3>ತ್ರಿಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?</h3>
                    <p><strong>ಹಂತ 1:</strong> ತ್ರಿಭುಜದ ಆಕಾರವನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ.</p>
                    <p><strong>ಹಂತ 2:</strong> ಅದರ ನೇರ ಬದಿಗಳನ್ನು ಎಣಿಸಿ.</p>
                    <div class="example-answer">ಉತ್ತರ: 3 ಬದಿಗಳು</div>
                </div>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 2</span>
                    <h3>ಚತುರ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಕರ್ಣಗಳಿವೆ?</h3>
                    <p><strong>ಹಂತ 1:</strong> ಚತುರ್ಭುಜಕ್ಕೆ 4 ಮೂಲೆಗಳಿವೆ.</p>
                    <p><strong>ಹಂತ 2:</strong> ವಿರುದ್ಧ ಮೂಲೆಗಳನ್ನು ಜೋಡಿಸಿ.</p>
                    <div class="example-answer">ಉತ್ತರ: 2 ಕರ್ಣಗಳು</div>
                </div>
            `
        }
    },


    "Three-Dimensional (3D) Shapes": {

        title: "Three-Dimensional (3D) Shapes",

        learn: {
            en: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">INTRODUCTION</span>
                    <h2>What are 3D Shapes?</h2>
                    <p>
                        Three-dimensional shapes are solid shapes.
                        They have length, breadth and height.
                        We can see and touch these objects around us.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>Remember:</strong>
                    3D shapes have three dimensions:
                    length, breadth and height.
                </div>

                <h3>Examples Around Us</h3>

                <div class="shape-learning-grid">
                    <div class="shape-learning-card">
                        <div class="solid-visual cube-visual"></div>
                        <strong>Cube</strong>
                        <p>Example: A dice</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual cylinder-visual"></div>
                        <strong>Cylinder</strong>
                        <p>Example: A tin can</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual sphere-visual"></div>
                        <strong>Sphere</strong>
                        <p>Example: A ball</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual cone-visual"></div>
                        <strong>Cone</strong>
                        <p>Example: An ice cream cone</p>
                    </div>
                </div>

                <h3>Solid and Hollow Cylinders</h3>

                <p>
                    The textbook explains how cylinders can be formed
                    by placing coins or bangles one above another.
                </p>

                <div class="lesson-highlight">
                    <strong>Solid Cylinder:</strong>
                    When coins are placed one above another, a solid
                    cylinder is formed.
                </div>

                <div class="lesson-highlight">
                    <strong>Hollow Cylinder:</strong>
                    When bangles are placed one above another, a hollow
                    cylinder is formed.
                </div>

                <h3>Objects Around Us</h3>
                <ul class="lesson-list">
                    <li>An iron rod is an example of a solid cylindrical object.</li>
                    <li>A plastic pipe is an example of a hollow cylindrical object.</li>
                    <li>A wax candle can have a solid cylindrical shape.</li>
                    <li>A thread reel is an example of a hollow cylindrical object.</li>
                </ul>
            `,

            kn: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">ಪರಿಚಯ</span>
                    <h2>3D ಆಕಾರಗಳು ಎಂದರೇನು?</h2>
                    <p>
                        ಮೂರು ಆಯಾಮದ ಆಕಾರಗಳು ಘನ ಆಕಾರಗಳಾಗಿವೆ.
                        ಇವು ಉದ್ದ, ಅಗಲ ಮತ್ತು ಎತ್ತರವನ್ನು ಹೊಂದಿರುತ್ತವೆ.
                        ನಮ್ಮ ಸುತ್ತಮುತ್ತ ಇಂತಹ ವಸ್ತುಗಳನ್ನು ನೋಡಬಹುದು ಮತ್ತು ಮುಟ್ಟಬಹುದು.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>ನೆನಪಿಡಿ:</strong>
                    3D ಆಕಾರಗಳು ಉದ್ದ, ಅಗಲ ಮತ್ತು ಎತ್ತರ ಎಂಬ
                    ಮೂರು ಆಯಾಮಗಳನ್ನು ಹೊಂದಿರುತ್ತವೆ.
                </div>

                <h3>ನಮ್ಮ ಸುತ್ತಲಿನ ಉದಾಹರಣೆಗಳು</h3>

                <div class="shape-learning-grid">
                    <div class="shape-learning-card">
                        <div class="solid-visual cube-visual"></div>
                        <strong>ಘನಾಕೃತಿ</strong>
                        <p>ಉದಾಹರಣೆ: ದಾಳ</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual cylinder-visual"></div>
                        <strong>ಸಿಲಿಂಡರ್</strong>
                        <p>ಉದಾಹರಣೆ: ಡಬ್ಬಿ</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual sphere-visual"></div>
                        <strong>ಗೋಳ</strong>
                        <p>ಉದಾಹರಣೆ: ಚೆಂಡು</p>
                    </div>

                    <div class="shape-learning-card">
                        <div class="solid-visual cone-visual"></div>
                        <strong>ಶಂಕು</strong>
                        <p>ಉದಾಹರಣೆ: ಐಸ್ ಕ್ರೀಮ್ ಕೋನ್</p>
                    </div>
                </div>

                <h3>ಘನ ಮತ್ತು ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್‌ಗಳು</h3>

                <p>
                    ನಾಣ್ಯಗಳು ಅಥವಾ ಬಳೆಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಇಡುವುದರಿಂದ
                    ಸಿಲಿಂಡರ್ ಆಕಾರ ಹೇಗೆ ಉಂಟಾಗುತ್ತದೆ ಎಂಬುದನ್ನು
                    ಪಠ್ಯಪುಸ್ತಕ ವಿವರಿಸುತ್ತದೆ.
                </p>

                <div class="lesson-highlight">
                    <strong>ಘನ ಸಿಲಿಂಡರ್:</strong>
                    ನಾಣ್ಯಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಇಟ್ಟಾಗ ಘನ ಸಿಲಿಂಡರ್ ಉಂಟಾಗುತ್ತದೆ.
                </div>

                <div class="lesson-highlight">
                    <strong>ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್:</strong>
                    ಬಳೆಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಇಟ್ಟಾಗ ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್ ಉಂಟಾಗುತ್ತದೆ.
                </div>

                <h3>ನಮ್ಮ ಸುತ್ತಲಿನ ವಸ್ತುಗಳು</h3>
                <ul class="lesson-list">
                    <li>ಕಬ್ಬಿಣದ ರಾಡ್ ಘನ ಸಿಲಿಂಡರ್‌ಗೆ ಉದಾಹರಣೆ.</li>
                    <li>ಪ್ಲಾಸ್ಟಿಕ್ ಪೈಪ್ ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್‌ಗೆ ಉದಾಹರಣೆ.</li>
                    <li>ಮೇಣದ ಬತ್ತಿ ಘನ ಸಿಲಿಂಡರ್ ಆಕಾರದಲ್ಲಿರಬಹುದು.</li>
                    <li>ದಾರ ಸುತ್ತುವ ರೀಲ್ ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್‌ಗೆ ಉದಾಹರಣೆ.</li>
                </ul>
            `
        },

        examples: {
            en: `
                <h2>Let's Identify 3D Shapes</h2>

                <div class="worked-example">
                    <span class="example-number">EXAMPLE 1</span>
                    <h3>Which 3D shape does a ball represent?</h3>
                    <p><strong>Step 1:</strong> Observe the ball.</p>
                    <p><strong>Step 2:</strong> It is round like a sphere.</p>
                    <div class="example-answer">Answer: Sphere</div>
                </div>

                <div class="worked-example">
                    <span class="example-number">EXAMPLE 2</span>
                    <h3>What is formed by stacking coins one above another?</h3>
                    <p><strong>Step 1:</strong> Coins are placed one above another.</p>
                    <p><strong>Step 2:</strong> The textbook identifies the resulting shape as a solid cylinder.</p>
                    <div class="example-answer">Answer: Solid cylinder</div>
                </div>
            `,

            kn: `
                <h2>3D ಆಕಾರಗಳನ್ನು ಗುರುತಿಸೋಣ</h2>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 1</span>
                    <h3>ಚೆಂಡು ಯಾವ 3D ಆಕಾರವನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ?</h3>
                    <p><strong>ಹಂತ 1:</strong> ಚೆಂಡನ್ನು ಗಮನಿಸಿ.</p>
                    <p><strong>ಹಂತ 2:</strong> ಅದು ಗೋಳದಂತೆ ದುಂಡಾಗಿರುತ್ತದೆ.</p>
                    <div class="example-answer">ಉತ್ತರ: ಗೋಳ</div>
                </div>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 2</span>
                    <h3>ನಾಣ್ಯಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಇಟ್ಟಾಗ ಯಾವ ಆಕಾರ ಉಂಟಾಗುತ್ತದೆ?</h3>
                    <p><strong>ಹಂತ 1:</strong> ನಾಣ್ಯಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಇಡಲಾಗುತ್ತದೆ.</p>
                    <p><strong>ಹಂತ 2:</strong> ಪಠ್ಯಪುಸ್ತಕದ ಪ್ರಕಾರ ಘನ ಸಿಲಿಂಡರ್ ಉಂಟಾಗುತ್ತದೆ.</p>
                    <div class="example-answer">ಉತ್ತರ: ಘನ ಸಿಲಿಂಡರ್</div>
                </div>
            `
        }
    },


    "Addition Without Carrying": {

        title: "Addition Without Carrying",

        learn: {
            en: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">INTRODUCTION</span>
                    <h2>What is Addition?</h2>
                    <p>
                        Addition means putting numbers together
                        to find their total or sum.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>Important:</strong>
                    In addition without carrying, the sum of digits
                    in each place value is less than 10.
                </div>

                <h3>Understand Place Value</h3>

                <div class="place-value-table">
                    <div class="place-value-cell">
                        <strong>Hundreds</strong>
                        <span>100</span>
                    </div>
                    <div class="place-value-cell">
                        <strong>Tens</strong>
                        <span>10</span>
                    </div>
                    <div class="place-value-cell">
                        <strong>Units</strong>
                        <span>1</span>
                    </div>
                </div>

                <h3>Steps of Addition</h3>
                <ol class="lesson-list">
                    <li>Write the numbers vertically according to their place values.</li>
                    <li>Add the digits in the units place.</li>
                    <li>Add the digits in the tens place.</li>
                    <li>Add the digits in the hundreds place.</li>
                    <li>Read the final number to get the sum.</li>
                </ol>

                <div class="lesson-highlight">
                    Always add units with units, tens with tens,
                    and hundreds with hundreds.
                </div>
            `,

            kn: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">ಪರಿಚಯ</span>
                    <h2>ಸಂಕಲನ ಎಂದರೇನು?</h2>
                    <p>
                        ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಸಂಖ್ಯೆಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ
                        ಅವುಗಳ ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯುವುದೇ ಸಂಕಲನ.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>ಮುಖ್ಯ ಅಂಶ:</strong>
                    ಕೈಸೇರಿಸದ ಸಂಕಲನದಲ್ಲಿ ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲಿನ ಅಂಕಿಗಳ ಮೊತ್ತ
                    10 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುತ್ತದೆ.
                </div>

                <h3>ಸ್ಥಾನಬೆಲೆಯನ್ನು ತಿಳಿಯೋಣ</h3>

                <div class="place-value-table">
                    <div class="place-value-cell">
                        <strong>ನೂರರ ಸ್ಥಾನ</strong>
                        <span>100</span>
                    </div>
                    <div class="place-value-cell">
                        <strong>ಹತ್ತರ ಸ್ಥಾನ</strong>
                        <span>10</span>
                    </div>
                    <div class="place-value-cell">
                        <strong>ಒಂದರ ಸ್ಥಾನ</strong>
                        <span>1</span>
                    </div>
                </div>

                <h3>ಸಂಕಲನದ ಹಂತಗಳು</h3>
                <ol class="lesson-list">
                    <li>ಸಂಖ್ಯೆಗಳನ್ನು ಅವುಗಳ ಸ್ಥಾನಬೆಲೆಗೆ ಅನುಗುಣವಾಗಿ ಲಂಬವಾಗಿ ಬರೆಯಿರಿ.</li>
                    <li>ಒಂದರ ಸ್ಥಾನದ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ.</li>
                    <li>ಹತ್ತರ ಸ್ಥಾನದ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ.</li>
                    <li>ನೂರರ ಸ್ಥಾನದ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ.</li>
                    <li>ಕೊನೆಯಲ್ಲಿ ಸಿಗುವ ಸಂಖ್ಯೆಯೇ ಮೊತ್ತ.</li>
                </ol>

                <div class="lesson-highlight">
                    ಒಂದರ ಸ್ಥಾನವನ್ನು ಒಂದರ ಸ್ಥಾನದೊಂದಿಗೆ,
                    ಹತ್ತರ ಸ್ಥಾನವನ್ನು ಹತ್ತರ ಸ್ಥಾನದೊಂದಿಗೆ,
                    ನೂರರ ಸ್ಥಾನವನ್ನು ನೂರರ ಸ್ಥಾನದೊಂದಿಗೆ ಕೂಡಿಸಿ.
                </div>
            `
        },

        examples: {
    en: `
        <h2>Textbook Example</h2>

        <div class="worked-example">
            <span class="example-number">EXAMPLE 1</span>
            <h3>Find the sum of 348 and 231.</h3>

            <div class="sum-working">
                <div class="sum-row">
                    <span></span>
                    <span>3</span><span>4</span><span>8</span>
                </div>
                <div class="sum-row">
                    <span>+</span>
                    <span>2</span><span>3</span><span>1</span>
                </div>
                <div class="sum-row">
                    <span></span>
                    <span class="sum-rule"></span>
                </div>
                <div class="sum-row sum-answer-row">
                    <span></span>
                    <span>5</span><span>7</span><span>9</span>
                </div>
            </div>

            <p><strong>Step 1 – Units:</strong> 8 + 1 = 9</p>
            <p><strong>Step 2 – Tens:</strong> 4 + 3 = 7</p>
            <p><strong>Step 3 – Hundreds:</strong> 3 + 2 = 5</p>

            <div class="example-answer">
                Answer: 348 + 231 = 579
            </div>
        </div>
    `,

    kn: `
        <h2>ಪಠ್ಯಪುಸ್ತಕದ ಉದಾಹರಣೆ</h2>

        <div class="worked-example">
            <span class="example-number">ಉದಾಹರಣೆ 1</span>
            <h3>348 ಮತ್ತು 231 ರ ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.</h3>

            <div class="sum-working">
                <div class="sum-row">
                    <span></span>
                    <span>3</span><span>4</span><span>8</span>
                </div>
                <div class="sum-row">
                    <span>+</span>
                    <span>2</span><span>3</span><span>1</span>
                </div>
                <div class="sum-row">
                    <span></span>
                    <span class="sum-rule"></span>
                </div>
                <div class="sum-row sum-answer-row">
                    <span></span>
                    <span>5</span><span>7</span><span>9</span>
                </div>
            </div>

            <p><strong>ಹಂತ 1 – ಒಂದರ ಸ್ಥಾನ:</strong> 8 + 1 = 9</p>
            <p><strong>ಹಂತ 2 – ಹತ್ತರ ಸ್ಥಾನ:</strong> 4 + 3 = 7</p>
            <p><strong>ಹಂತ 3 – ನೂರರ ಸ್ಥಾನ:</strong> 3 + 2 = 5</p>

            <div class="example-answer">
                ಉತ್ತರ: 348 + 231 = 579
            </div>
        </div>
            `,

            kn: `
                <h2>ಪಠ್ಯಪುಸ್ತಕದ ಉದಾಹರಣೆ</h2>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 1</span>
                    <h3>348 ಮತ್ತು 231 ರ ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.</h3>

                    <div class="sum-working">
                        <div>  348</div>
                        <div>+ 231</div>
                        <div class="sum-line">─────</div>
                        <div class="sum-answer">  579</div>
                    </div>

                    <p><strong>ಹಂತ 1 – ಒಂದರ ಸ್ಥಾನ:</strong> 8 + 1 = 9</p>
                    <p><strong>ಹಂತ 2 – ಹತ್ತರ ಸ್ಥಾನ:</strong> 4 + 3 = 7</p>
                    <p><strong>ಹಂತ 3 – ನೂರರ ಸ್ಥಾನ:</strong> 3 + 2 = 5</p>

                    <div class="example-answer">
                        ಉತ್ತರ: 348 + 231 = 579
                    </div>
                </div>
            `
        }
    },


    "Addition With Carrying": {

        title: "Addition With Carrying",

        learn: {
            en: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">INTRODUCTION</span>
                    <h2>What is Addition With Carrying?</h2>
                    <p>
                        Sometimes, when we add digits in a place value,
                        the sum is 10 or more. We write the units digit
                        and carry the remaining value to the next place.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>Remember:</strong>
                    Carrying means moving the extra value
                    to the next place value.
                </div>

                <h3>Steps of Addition With Carrying</h3>
                <ol class="lesson-list">
                    <li>Write the numbers vertically according to their place values.</li>
                    <li>Add the digits in the units place.</li>
                    <li>If the sum is 10 or more, write the units digit and carry 1 to the tens place.</li>
                    <li>Add the tens digits along with the carried 1.</li>
                    <li>If needed, carry 1 to the hundreds place.</li>
                    <li>Add the hundreds digits and write the final sum.</li>
                </ol>

                <div class="lesson-highlight">
                    For example, 6 + 6 = 12.
                    Write 2 in the units place and carry 1 to the tens place.
                </div>
            `,

            kn: `
                <div class="lesson-intro">
                    <span class="lesson-section-label">ಪರಿಚಯ</span>
                    <h2>ಕೈಸೇರಿಸಿ ಸಂಕಲನ ಎಂದರೇನು?</h2>
                    <p>
                        ಕೆಲವೊಮ್ಮೆ ಒಂದು ಸ್ಥಾನದಲ್ಲಿನ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿದಾಗ
                        ಮೊತ್ತವು 10 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿರುತ್ತದೆ.
                        ಆಗ ಒಂದರ ಅಂಕಿಯನ್ನು ಬರೆದು ಉಳಿದ ಮೌಲ್ಯವನ್ನು
                        ಮುಂದಿನ ಸ್ಥಾನಕ್ಕೆ ಕೊಂಡೊಯ್ಯುತ್ತೇವೆ.
                    </p>
                </div>

                <div class="lesson-highlight">
                    <strong>ನೆನಪಿಡಿ:</strong>
                    ಒಂದು ಸ್ಥಾನದಲ್ಲಿ ಉಳಿದ ಮೌಲ್ಯವನ್ನು ಮುಂದಿನ ಸ್ಥಾನಕ್ಕೆ
                    ಕೊಂಡೊಯ್ಯುವುದನ್ನು ಕೈಸೇರಿಸುವುದು ಎನ್ನುತ್ತೇವೆ.
                </div>

                <h3>ಕೈಸೇರಿಸಿ ಸಂಕಲನದ ಹಂತಗಳು</h3>
                <ol class="lesson-list">
                    <li>ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ಥಾನಬೆಲೆಗೆ ಅನುಗುಣವಾಗಿ ಲಂಬವಾಗಿ ಬರೆಯಿರಿ.</li>
                    <li>ಒಂದರ ಸ್ಥಾನದ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ.</li>
                    <li>ಮೊತ್ತವು 10 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಒಂದರ ಅಂಕಿಯನ್ನು ಬರೆದು 1 ಅನ್ನು ಹತ್ತರ ಸ್ಥಾನಕ್ಕೆ ಕೊಂಡೊಯ್ಯಿರಿ.</li>
                    <li>ಹತ್ತರ ಸ್ಥಾನದ ಅಂಕಿಗಳಿಗೆ ಕೈಸೇರಿಸಿದ 1 ಅನ್ನು ಸೇರಿಸಿ ಕೂಡಿಸಿ.</li>
                    <li>ಅಗತ್ಯವಿದ್ದರೆ 1 ಅನ್ನು ನೂರರ ಸ್ಥಾನಕ್ಕೆ ಕೊಂಡೊಯ್ಯಿರಿ.</li>
                    <li>ನೂರರ ಸ್ಥಾನದ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ ಅಂತಿಮ ಮೊತ್ತವನ್ನು ಬರೆಯಿರಿ.</li>
                </ol>

                <div class="lesson-highlight">
                    ಉದಾಹರಣೆಗೆ, 6 + 6 = 12.
                    ಒಂದರ ಸ್ಥಾನದಲ್ಲಿ 2 ಬರೆದು 1 ಅನ್ನು ಹತ್ತರ ಸ್ಥಾನಕ್ಕೆ ಕೊಂಡೊಯ್ಯಿರಿ.
                </div>
            `
        },

        examples: {
    en: `
        <h2>Textbook Example</h2>

        <div class="worked-example">
            <span class="example-number">EXAMPLE 1</span>
            <h3>Find the sum of 466 and 176.</h3>

            <div class="sum-working">
                <div class="sum-row">
                    <span></span>
                    <span>4</span><span>6</span><span>6</span>
                </div>
                <div class="sum-row">
                    <span>+</span>
                    <span>1</span><span>7</span><span>6</span>
                </div>
                <div class="sum-row">
                    <span></span>
                    <span class="sum-rule"></span>
                </div>
                <div class="sum-row sum-answer-row">
                    <span></span>
                    <span>6</span><span>4</span><span>2</span>
                </div>
            </div>

            <p><strong>Step 1 – Units:</strong> 6 + 6 = 12. Write 2 and carry 1.</p>
            <p><strong>Step 2 – Tens:</strong> 1 + 6 + 7 = 14. Write 4 and carry 1.</p>
            <p><strong>Step 3 – Hundreds:</strong> 1 + 4 + 1 = 6.</p>

            <div class="example-answer">
                Answer: 466 + 176 = 642
            </div>
        </div>
    `,

    kn: `
        <h2>ಪಠ್ಯಪುಸ್ತಕದ ಉದಾಹರಣೆ</h2>

        <div class="worked-example">
            <span class="example-number">ಉದಾಹರಣೆ 1</span>
            <h3>466 ಮತ್ತು 176 ರ ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.</h3>

            <div class="sum-working">
                <div class="sum-row">
                    <span></span>
                    <span>4</span><span>6</span><span>6</span>
                </div>
                <div class="sum-row">
                    <span>+</span>
                    <span>1</span><span>7</span><span>6</span>
                </div>
                <div class="sum-row">
                    <span></span>
                    <span class="sum-rule"></span>
                </div>
                <div class="sum-row sum-answer-row">
                    <span></span>
                    <span>6</span><span>4</span><span>2</span>
                </div>
            </div>

            <p><strong>ಹಂತ 1 – ಒಂದರ ಸ್ಥಾನ:</strong> 6 + 6 = 12. 2 ಬರೆದು 1 ಅನ್ನು ಕೈಸೇರಿಸಿ.</p>
            <p><strong>ಹಂತ 2 – ಹತ್ತರ ಸ್ಥಾನ:</strong> 1 + 6 + 7 = 14. 4 ಬರೆದು 1 ಅನ್ನು ಕೈಸೇರಿಸಿ.</p>
            <p><strong>ಹಂತ 3 – ನೂರರ ಸ್ಥಾನ:</strong> 1 + 4 + 1 = 6.</p>

            <div class="example-answer">
                ಉತ್ತರ: 466 + 176 = 642
            </div>
        </div>
            `,

            kn: `
                <h2>ಪಠ್ಯಪುಸ್ತಕದ ಉದಾಹರಣೆ</h2>

                <div class="worked-example">
                    <span class="example-number">ಉದಾಹರಣೆ 1</span>
                    <h3>466 ಮತ್ತು 176 ರ ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.</h3>

                    <div class="sum-working">
                        <div>  466</div>
                        <div>+ 176</div>
                        <div class="sum-line">─────</div>
                        <div class="sum-answer">  642</div>
                    </div>

                    <p><strong>ಹಂತ 1 – ಒಂದರ ಸ್ಥಾನ:</strong> 6 + 6 = 12. 2 ಬರೆದು 1 ಅನ್ನು ಕೈಸೇರಿಸಿ.</p>
                    <p><strong>ಹಂತ 2 – ಹತ್ತರ ಸ್ಥಾನ:</strong> 1 + 6 + 7 = 14. 4 ಬರೆದು 1 ಅನ್ನು ಕೈಸೇರಿಸಿ.</p>
                    <p><strong>ಹಂತ 3 – ನೂರರ ಸ್ಥಾನ:</strong> 1 + 4 + 1 = 6.</p>

                    <div class="example-answer">
                        ಉತ್ತರ: 466 + 176 = 642
                    </div>
                </div>
            `
        }
    }

};

// Temporary topic-opening function
// Learning Module will be added in the next checkpoint
// ==========================================
// VIDYASETU - OPEN LEARNING MODULE
// ==========================================

let currentLessonTopic = "";
let currentLessonLanguage = "en";
let currentLessonTab = "learn";


function openTopic(topicName) {

    if (!lessonData[topicName]) {
        alert("Lesson content is being prepared for this topic.");
        return;
    }

    currentLessonTopic = topicName;
    currentLessonLanguage = "en";
    currentLessonTab = "learn";

    document.getElementById("lessonTitle").textContent = topicName;

    document.getElementById("lessonClass").textContent =
        `Class ${selectedClass} Mathematics`;

    document.getElementById("englishButton").classList.add("active");
    document.getElementById("kannadaButton").classList.remove("active");

    document.querySelectorAll(".lesson-tab").forEach(button => {
        button.classList.remove("active");
    });

    document.querySelector(".lesson-tab").classList.add("active");

    renderLessonContent();

    showPage("lessonPage");
    updateNavigation("standards");
}


// Display the selected lesson section
// ==========================================
// VIDYASETU - LESSON CONTENT RENDERING
// ==========================================

function renderLessonContent() {

    if (currentLessonTab === "activities") {
        renderActivityMenu();
        return;
    }

    if (currentLessonTab === "quiz") {
        renderQuiz();
        return;
    }

    if (currentLessonTab === "worksheet") {
        renderWorksheet();
        return;
    }

    const lesson = lessonData[currentLessonTopic];

    if (!lesson) return;

    const content = lesson[currentLessonTab][currentLessonLanguage];

    document.getElementById("lessonContent").innerHTML = content;
}


// Switch between Learn and Worked Examples
function showLessonTab(tabName, clickedButton) {

    currentLessonTab = tabName;

    document.querySelectorAll(".lesson-tab").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        const buttons = document.querySelectorAll(".lesson-tab");

        if (tabName === "learn") {
            buttons[0].classList.add("active");
        } else {
            buttons[1].classList.add("active");
        }
    }

    renderLessonContent();

    document.getElementById("lessonContent").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Switch between English and Kannada
function setLessonLanguage(language) {

    currentLessonLanguage = language;

    document.getElementById("englishButton").classList.toggle(
        "active",
        language === "en"
    );

    document.getElementById("kannadaButton").classList.toggle(
        "active",
        language === "kn"
    );

    renderLessonContent();
}


// Return to the selected chapter's topic list
function backToTopics() {

    showTopics(selectedClass, selectedChapter);

}

// ==========================================
// VIDYASETU - MATCH THE FOLLOWING DATA
// CLASS 3 - TEXTBOOK BASED
// ==========================================

const activityData = {

    "Two-Dimensional (2D) Shapes": {
        en: {
            title: "Match the Shapes Concepts",
            instruction: "Match each item with its correct description.",
            leftLabel: "ITEMS",
            rightLabel: "DESCRIPTIONS",
            pairs: [
                { left: "Quadrilateral", right: "A plane figure with 4 sides and 4 corners" },
                { left: "Diagonals", right: "Lines joining opposite corners" },
                { left: "Paper folding", right: "A way to create new shapes" },
                { left: "Tangram", right: "A puzzle made using seven pieces" }
            ]
        },
        kn: {
            title: "ಆಕಾರಗಳ ಪರಿಕಲ್ಪನೆಗಳನ್ನು ಹೊಂದಿಸಿ",
            instruction: "ಪ್ರತಿಯೊಂದು ಪದವನ್ನು ಅದರ ಸರಿಯಾದ ವಿವರಣೆಯೊಂದಿಗೆ ಹೊಂದಿಸಿ.",
            leftLabel: "ಪದಗಳು",
            rightLabel: "ವಿವರಣೆಗಳು",
            pairs: [
                { left: "ಚತುರ್ಭುಜ", right: "4 ಬದಿಗಳು ಮತ್ತು 4 ಮೂಲೆಗಳಿರುವ ಸಮತಲ ಆಕೃತಿ" },
                { left: "ಕರ್ಣಗಳು", right: "ಎದುರು ಮೂಲೆಗಳನ್ನು ಸೇರಿಸುವ ರೇಖೆಗಳು" },
                { left: "ಕಾಗದ ಮಡಿಸುವುದು", right: "ಹೊಸ ಆಕಾರಗಳನ್ನು ರಚಿಸುವ ವಿಧಾನ" },
                { left: "ಟ್ಯಾಂಗ್ರಾಮ್", right: "ಏಳು ತುಂಡುಗಳಿಂದ ಮಾಡಿದ ಒಗಟು" }
            ]
        }
    },

    "Three-Dimensional (3D) Shapes": {
        en: {
            title: "Match the Objects and Their Formation",
            instruction: "Match each item with what it helps us make or understand.",
            leftLabel: "ITEMS",
            rightLabel: "DESCRIPTIONS",
            pairs: [
                { left: "Stack of coins", right: "Solid cylinder" },
                { left: "Stack of bangles", right: "Hollow cylinder" },
                { left: "Length, breadth and height", right: "Dimensions of a 3D object" },
                { left: "Coins placed one above another", right: "A solid shape is formed" }
            ]
        },
        kn: {
            title: "ವಸ್ತುಗಳು ಮತ್ತು ಅವುಗಳ ರಚನೆಯನ್ನು ಹೊಂದಿಸಿ",
            instruction: "ಪ್ರತಿಯೊಂದು ವಸ್ತುವನ್ನು ಅದು ರಚಿಸುವ ಆಕಾರದೊಂದಿಗೆ ಹೊಂದಿಸಿ.",
            leftLabel: "ವಸ್ತುಗಳು",
            rightLabel: "ವಿವರಣೆಗಳು",
            pairs: [
                { left: "ನಾಣ್ಯಗಳ ರಾಶಿ", right: "ಘನ ಸಿಲಿಂಡರ್" },
                { left: "ಬಳೆಗಳ ರಾಶಿ", right: "ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್" },
                { left: "ಉದ್ದ, ಅಗಲ ಮತ್ತು ಎತ್ತರ", right: "3D ವಸ್ತುವಿನ ಆಯಾಮಗಳು" },
                { left: "ಒಂದರ ಮೇಲೊಂದು ಇಟ್ಟ ನಾಣ್ಯಗಳು", right: "ಘನ ಆಕಾರ ರಚನೆಯಾಗುತ್ತದೆ" }
            ]
        }
    },

    "Addition Without Carrying": {
        en: {
            title: "Match the Addition Sums",
            instruction: "Match each addition problem with its correct answer.",
            leftLabel: "ADDITION",
            rightLabel: "ANSWERS",
            pairs: [
                { left: "253 + 323", right: "576" },
                { left: "576 + 422", right: "998" },
                { left: "243 + 716", right: "959" },
                { left: "253 + 413", right: "666" }
            ]
        },
        kn: {
            title: "ಸಂಕಲನದ ಮೊತ್ತಗಳನ್ನು ಹೊಂದಿಸಿ",
            instruction: "ಪ್ರತಿಯೊಂದು ಸಂಕಲನದ ಪ್ರಶ್ನೆಯನ್ನು ಸರಿಯಾದ ಉತ್ತರದೊಂದಿಗೆ ಹೊಂದಿಸಿ.",
            leftLabel: "ಸಂಕಲನ",
            rightLabel: "ಉತ್ತರಗಳು",
            pairs: [
                { left: "253 + 323", right: "576" },
                { left: "576 + 422", right: "998" },
                { left: "243 + 716", right: "959" },
                { left: "253 + 413", right: "666" }
            ]
        }
    },

    "Addition With Carrying": {
        en: {
            title: "Match the Carrying Sums",
            instruction: "Match each addition problem with its correct answer.",
            leftLabel: "ADDITION",
            rightLabel: "ANSWERS",
            pairs: [
                { left: "248 + 438", right: "686" },
                { left: "296 + 362", right: "658" },
                { left: "299 + 362", right: "661" },
                { left: "284 + 248", right: "532" }
            ]
        },
        kn: {
            title: "ಕೈಸೇರಿಸಿ ಸಂಕಲನದ ಮೊತ್ತಗಳನ್ನು ಹೊಂದಿಸಿ",
            instruction: "ಪ್ರತಿಯೊಂದು ಸಂಕಲನದ ಪ್ರಶ್ನೆಯನ್ನು ಸರಿಯಾದ ಉತ್ತರದೊಂದಿಗೆ ಹೊಂದಿಸಿ.",
            leftLabel: "ಸಂಕಲನ",
            rightLabel: "ಉತ್ತರಗಳು",
            pairs: [
                { left: "248 + 438", right: "686" },
                { left: "296 + 362", right: "658" },
                { left: "299 + 362", right: "661" },
                { left: "284 + 248", right: "532" }
            ]
        }
    }

};

// Activity progress
let activitySelectedLeft = null;
let activityMatchedPairs = [];
let activityAttempts = 0;
let activityFeedback = "";
let activityCompleted = false;
// ==========================================
// VIDYASETU - INTERACTIVE MATCHING ACTIVITY
// ==========================================

function renderActivity() {

    const activity = activityData[currentLessonTopic];

    const contentArea = document.getElementById("lessonContent");

    if (!activity) {
        contentArea.innerHTML = `
            <div class="topics-coming-soon">
                <h2>Activity Coming Soon!</h2>
                <p>We are preparing an activity for this topic.</p>
            </div>
        `;
        return;
    }

    const data = activity[currentLessonLanguage];

    const shuffledRight = [...data.pairs]
        .sort(() => Math.random() - 0.5);

    window.currentActivityRight = shuffledRight;

    activitySelectedLeft = null;
    activityMatchedPairs = [];
    activityAttempts = 0;
    activityFeedback = "";
    activityCompleted = false;

    contentArea.innerHTML = `
        <div class="activity-header">
            <span class="activity-label">INTERACTIVE LEARNING</span>

            <h2>${data.title}</h2>

            <p>${data.instruction}</p>
        </div>

        <div class="activity-progress">
            <span id="activityScore">Matched: 0 / 4</span>
            <span id="activityAttempts">Attempts: 0</span>
        </div>

        <div class="matching-area">

            <div class="matching-column">
                <h3>${data.leftLabel}</h3>

                <div id="matchingLeft">
                    ${data.pairs.map((pair, index) => `
                        <button
                            class="matching-card"
                            data-left-index="${index}"
                            onclick="selectActivityLeft(${index})"
                        >
                            ${pair.left}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="matching-column">
                <h3>${data.rightLabel}</h3>

                <div id="matchingRight">
                    ${shuffledRight.map((pair, index) => `
                        <button
                            class="matching-card"
                            data-right-index="${index}"
                            onclick="selectActivityRight(${index})"
                        >
                            ${pair.right}
                        </button>
                    `).join("")}
                </div>
            </div>

        </div>

        <div id="activityFeedback" class="activity-feedback">
            ${currentLessonLanguage === "en"
                ? "Choose a card from each column to make a match."
                : "ಹೊಂದಿಸಲು ಎರಡೂ ಕಾಲಮ್‌ಗಳಿಂದ ಒಂದೊಂದು ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ."}
        </div>

        <div id="activityResult"></div>

        <div class="activity-actions">
            <button class="btn btn-secondary"
                    onclick="resetActivity()">
                ${currentLessonLanguage === "en" ? "↻ Try Again" : "↻ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ"}
            </button>
        </div>
    `;
}


// Select a question card
function selectActivityLeft(index) {

    if (activityCompleted) return;

    activitySelectedLeft = index;

    document.querySelectorAll("[data-left-index]").forEach(button => {
        button.classList.toggle(
            "selected",
            Number(button.dataset.leftIndex) === index
        );
    });

    setActivityFeedback(
        currentLessonLanguage === "en"
            ? "Now choose the matching answer on the right."
            : "ಈಗ ಬಲಭಾಗದಲ್ಲಿರುವ ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        "neutral"
    );
}


// Select an answer card
function selectActivityRight(index) {

    if (activityCompleted) return;

    if (activitySelectedLeft === null) {

        setActivityFeedback(
            currentLessonLanguage === "en"
                ? "First select a card from the left column."
                : "ಮೊದಲು ಎಡಭಾಗದಿಂದ ಒಂದು ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.",
            "neutral"
        );

        return;
    }

    const activity = activityData[currentLessonTopic];
    const pairs = activity[currentLessonLanguage].pairs;

    const selectedQuestion = pairs[activitySelectedLeft];
    const selectedAnswer = window.currentActivityRight[index];

    activityAttempts++;

    if (selectedQuestion.right === selectedAnswer.right) {

        activityMatchedPairs.push(activitySelectedLeft);

        document.querySelector(
            `[data-left-index="${activitySelectedLeft}"]`
        ).classList.add("matched");

        document.querySelector(
            `[data-right-index="${index}"]`
        ).classList.add("matched");

        document.querySelector(
            `[data-left-index="${activitySelectedLeft}"]`
        ).disabled = true;

        document.querySelector(
            `[data-right-index="${index}"]`
        ).disabled = true;

        setActivityFeedback(
            currentLessonLanguage === "en"
                ? "Correct match! Well done!"
                : "ಸರಿಯಾದ ಹೊಂದಾಣಿಕೆ! ಚೆನ್ನಾಗಿದೆ!",
            "correct"
        );

    } else {

        setActivityFeedback(
            currentLessonLanguage === "en"
                ? "Not quite! Try another answer."
                : "ಇದು ಸರಿಯಾದ ಉತ್ತರ ಅಲ್ಲ! ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.",
            "incorrect"
        );
    }

    activitySelectedLeft = null;

    document.querySelectorAll("[data-left-index]").forEach(button => {
        button.classList.remove("selected");
    });

    document.getElementById("activityScore").textContent =
        currentLessonLanguage === "en"
            ? `Matched: ${activityMatchedPairs.length} / 4`
            : `ಹೊಂದಿಸಿದ್ದು: ${activityMatchedPairs.length} / 4`;

    document.getElementById("activityAttempts").textContent =
        currentLessonLanguage === "en"
            ? `Attempts: ${activityAttempts}`
            : `ಪ್ರಯತ್ನಗಳು: ${activityAttempts}`;

    if (activityMatchedPairs.length === 4) {
        finishActivity();
    }
}


// Show activity feedback
function setActivityFeedback(message, type) {

    const feedback = document.getElementById("activityFeedback");

    if (!feedback) return;

    feedback.textContent = message;
    feedback.className = `activity-feedback ${type}`;
}


// Finish the activity
function finishActivity() {

    activityCompleted = true;

    const result = document.getElementById("activityResult");

    result.innerHTML = `
        <div class="activity-complete">
            <div class="activity-trophy">🏆</div>

            <h2>
                ${currentLessonLanguage === "en"
                    ? "Excellent Work!"
                    : "ಅತ್ಯುತ್ತಮ ಪ್ರಯತ್ನ!"}
            </h2>

            <p>
                ${currentLessonLanguage === "en"
                    ? "You matched all four pairs correctly."
                    : "ನೀವು ಎಲ್ಲಾ ನಾಲ್ಕು ಜೋಡಿಗಳನ್ನು ಸರಿಯಾಗಿ ಹೊಂದಿಸಿದ್ದೀರಿ."}
            </p>

            <strong>
                ${currentLessonLanguage === "en"
                    ? "Score: 4 / 4"
                    : "ಅಂಕಗಳು: 4 / 4"}
            </strong>
        </div>
    `;

    setActivityFeedback(
        currentLessonLanguage === "en"
            ? "Activity completed successfully!"
            : "ಚಟುವಟಿಕೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!",
        "correct"
    );
}


// Reset activity
function resetActivity() {
    renderActivity();
}


// ==========================================
// VIDYASETU - QUIZ QUESTION BANK
// CLASS 3 - TEXTBOOK BASED MCQs
// ==========================================

const quizData = {

    "Two-Dimensional (2D) Shapes": [
        {
            q: "A triangle is a plane figure with how many sides?",
            kn: "ತ್ರಿಭುಜವು ಎಷ್ಟು ಬದಿಗಳನ್ನು ಹೊಂದಿರುವ ಸಮತಲ ಆಕೃತಿಯಾಗಿದೆ?",
            options: ["2", "3", "4", "5"],
            answer: 1,
            explanation: "A triangle has 3 sides."
        },
        {
            q: "How many diagonals does a quadrilateral have?",
            kn: "ಚತುರ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಕರ್ಣಗಳಿವೆ?",
            options: ["1", "2", "3", "4"],
            answer: 1,
            explanation: "A quadrilateral has 2 diagonals."
        },
        {
            q: "Which type of lines can be used to make shapes on a dot-grid?",
            kn: "ಚುಕ್ಕೆಗಳ ಜಾಲದಲ್ಲಿ ಆಕಾರಗಳನ್ನು ಮಾಡಲು ಯಾವ ರೀತಿಯ ರೇಖೆಗಳನ್ನು ಬಳಸಬಹುದು?",
            options: [
                "Only straight lines",
                "Only curved lines",
                "Straight lines and curves",
                "No lines"
            ],
            answer: 2,
            explanation: "Shapes can be made using both straight lines and curves."
        },
        {
            q: "What can we use to make different figures in a tangram activity?",
            kn: "ಟ್ಯಾಂಗ್ರಾಮ್ ಚಟುವಟಿಕೆಯಲ್ಲಿ ವಿವಿಧ ಆಕೃತಿಗಳನ್ನು ಮಾಡಲು ಯಾವುದನ್ನು ಬಳಸುತ್ತೇವೆ?",
            options: [
                "Seven puzzle pieces",
                "Coins only",
                "Bangles only",
                "A ruler only"
            ],
            answer: 0,
            explanation: "A tangram uses seven pieces to create different figures."
        },
        {
            q: "What should similar-shaped tiles do when arranged to cover a floor?",
            kn: "ನೆಲವನ್ನು ಮುಚ್ಚಲು ಒಂದೇ ರೀತಿಯ ಅಂಚುಗಳನ್ನು ಜೋಡಿಸಿದಾಗ ಅವು ಹೇಗಿರಬೇಕು?",
            options: [
                "Leave large gaps",
                "Cover the region without gaps",
                "Overlap completely",
                "Remain in a pile"
            ],
            answer: 1,
            explanation: "Similar-shaped tiles can cover a region without leaving gaps."
        }
    ],

    "Three-Dimensional (3D) Shapes": [
        {
            q: "Which three measurements describe a 3D object?",
            kn: "3D ವಸ್ತುವನ್ನು ವಿವರಿಸುವ ಮೂರು ಅಳತೆಗಳು ಯಾವುವು?",
            options: [
                "Sides, corners and diagonals",
                "Length, breadth and height",
                "Only length and breadth",
                "Only height"
            ],
            answer: 1,
            explanation: "A 3D object has length, breadth and height."
        },
        {
            q: "What is formed when bangles are piled one above another?",
            kn: "ಬಳೆಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಿದಾಗ ಯಾವ ಆಕಾರ ಉಂಟಾಗುತ್ತದೆ?",
            options: [
                "Solid cylinder",
                "Hollow cylinder",
                "Flat square",
                "Triangle"
            ],
            answer: 1,
            explanation: "A pile of bangles forms a hollow cylinder."
        },
        {
            q: "What is formed by piling coins one above another?",
            kn: "ನಾಣ್ಯಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಿದಾಗ ಯಾವ ಆಕಾರ ಉಂಟಾಗುತ್ತದೆ?",
            options: [
                "Hollow cylinder",
                "Solid cylinder",
                "Flat circle",
                "Rectangle"
            ],
            answer: 1,
            explanation: "A pile of coins forms a solid cylinder."
        },
        {
            q: "Which of these activities helps us explore the difference between solid and hollow cylinders?",
            kn: "ಘನ ಮತ್ತು ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್‌ಗಳ ವ್ಯತ್ಯಾಸವನ್ನು ತಿಳಿಯಲು ಯಾವ ಚಟುವಟಿಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
            options: [
                "Stacking coins and bangles",
                "Drawing a map",
                "Adding numbers",
                "Reading a story"
            ],
            answer: 0,
            explanation: "Stacking coins and bangles helps us compare the two forms."
        },
        {
            q: "A hollow cylinder has:",
            kn: "ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ ಏನಿರುತ್ತದೆ?",
            options: [
                "An empty space inside",
                "No height",
                "Only a flat surface",
                "Four corners"
            ],
            answer: 0,
            explanation: "A hollow cylinder has an empty space inside."
        }
    ],

    "Addition Without Carrying": [
        {
            q: "What is the expanded form of 374?",
            kn: "374 ರ ವಿಸ್ತೃತ ರೂಪ ಯಾವುದು?",
            options: [
                "300 + 70 + 4",
                "300 + 7 + 4",
                "30 + 70 + 4",
                "300 + 40 + 7"
            ],
            answer: 0,
            explanation: "374 = 300 + 70 + 4."
        },
        {
            q: "What is the value of 7 in the number 374?",
            kn: "374 ಸಂಖ್ಯೆಯಲ್ಲಿ 7 ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?",
            options: ["7", "70", "700", "7000"],
            answer: 1,
            explanation: "7 is in the tens place, so its value is 70."
        },
        {
            q: "What is 49 + 42?",
            kn: "49 + 42 ಎಷ್ಟು?",
            options: ["81", "91", "89", "92"],
            answer: 1,
            explanation: "49 + 42 = 91."
        },
        {
            q: "What is 43 + 35?",
            kn: "43 + 35 ಎಷ್ಟು?",
            options: ["68", "78", "88", "79"],
            answer: 1,
            explanation: "43 + 35 = 78."
        },
        {
            q: "What is 23 + 64?",
            kn: "23 + 64 ಎಷ್ಟು?",
            options: ["77", "87", "97", "86"],
            answer: 1,
            explanation: "23 + 64 = 87."
        }
    ],

    "Addition With Carrying": [
        {
            q: "What is 8 + 7?",
            kn: "8 + 7 ಎಷ್ಟು?",
            options: ["13", "14", "15", "16"],
            answer: 2,
            explanation: "8 + 7 = 15. We write 5 units and carry 1 ten."
        },
        {
            q: "When the sum in the units column is 15, how many tens are carried to the tens column?",
            kn: "ಘಟಕಗಳ ಕಾಲಮ್‌ನ ಮೊತ್ತ 15 ಆಗಿದ್ದರೆ, ದಶಕಗಳ ಕಾಲಮ್‌ಗೆ ಎಷ್ಟು ದಶಕಗಳನ್ನು ಕೈಸೇರಿಸುತ್ತೇವೆ?",
            options: ["0", "1", "2", "5"],
            answer: 1,
            explanation: "15 units means 1 ten and 5 units. We carry 1 ten."
        },
        
{
    q: "What is 328 + 133?",
    kn: "328 + 133 ಎಷ್ಟು?",
    options: ["451", "461", "471", "481"],
    answer: 1,
    explanation: "328 + 133 = 461. We carry 1 from the units column."
},
{
    q: "What is 266 + 314?",
    kn: "266 + 314 ಎಷ್ಟು?",
    options: ["570", "580", "590", "600"],
    answer: 1,
    explanation: "266 + 314 = 580. Adding the units gives 10, so we carry 1 ten."
},

        {
            q: "A class has 109 frogs in one picture and 37 hens in another picture. How many animals are shown altogether?",
            kn: "ಒಂದು ಚಿತ್ರದಲ್ಲಿ 109 ಕಪ್ಪೆಗಳಿವೆ ಮತ್ತು ಮತ್ತೊಂದು ಚಿತ್ರದಲ್ಲಿ 37 ಕೋಳಿಗಳಿವೆ. ಒಟ್ಟು ಎಷ್ಟು ಪ್ರಾಣಿಗಳಿವೆ?",
            options: ["136", "146", "156", "166"],
            answer: 1,
            explanation: "109 + 37 = 146."
        }
    ]

};

// ==========================================
// VIDYASETU - ACTIVITY ZONE MENU
// ==========================================

let choiceActivityIndex = 0;
let choiceActivityScore = 0;
let blankActivityIndex = 0;
let blankActivityScore = 0;



function renderActivityMenu() {

    const isEnglish = currentLessonLanguage === "en";

    document.getElementById("lessonContent").innerHTML = `
        <div class="activity-header">
            <span class="activity-label">VIDYASETU ACTIVITY ZONE</span>
            <h2>${isEnglish ? "Choose Your Activity" : "ನಿಮ್ಮ ಚಟುವಟಿಕೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"}</h2>
            <p>
                ${isEnglish
                    ? "Learn by matching and exploring with your hands."
                    : "ಹೊಂದಿಸುವ ಮತ್ತು ಕೈಯಾರೆ ಮಾಡುವ ಚಟುವಟಿಕೆಗಳ ಮೂಲಕ ಕಲಿಯಿರಿ."}
            </p>
        </div>

        <div class="activity-choice-grid">

            <button class="activity-choice-card" onclick="renderActivity()">
                <span>🔗</span>
                <h3>${isEnglish ? "Match the Following" : "ಹೊಂದಿಸಿ"}</h3>
                <p>
                    ${isEnglish
                        ? "Match each item with its correct description."
                        : "ಪ್ರತಿಯೊಂದು ಪದವನ್ನು ಸರಿಯಾದ ವಿವರಣೆಯೊಂದಿಗೆ ಹೊಂದಿಸಿ."}
                </p>
                <strong>
                    ${isEnglish ? "Start Matching →" : "ಹೊಂದಿಸಲು ಪ್ರಾರಂಭಿಸಿ →"}
                </strong>
            </button>

            <button class="activity-choice-card" onclick="renderHandsOnActivity()">
                <span>🧩</span>
                <h3>${isEnglish ? "Hands-on Activities" : "ಪ್ರಾಯೋಗಿಕ ಚಟುವಟಿಕೆಗಳು"}</h3>
                <p>
                    ${isEnglish
                        ? "Fold, cut, draw, arrange and explore."
                        : "ಮಡಿಸಿ, ಕತ್ತರಿಸಿ, ಚಿತ್ರಿಸಿ, ಜೋಡಿಸಿ ಮತ್ತು ಅನ್ವೇಷಿಸಿ."}
                </p>
                <strong>
                    ${isEnglish ? "Explore Activities →" : "ಚಟುವಟಿಕೆಗಳನ್ನು ನೋಡಿ →"}
                </strong>
            </button>

        </div>
    `;
}

function renderHandsOnActivity() {

    const lesson = handsOnData[currentLessonTopic];

    const content = document.getElementById("lessonContent");
    const isEnglish = currentLessonLanguage === "en";

    if (!lesson || !lesson[currentLessonLanguage]) {
        content.innerHTML = `
            <div class="activity-header">
                <h2>${isEnglish ? "Activities Coming Soon" : "ಚಟುವಟಿಕೆಗಳು ಶೀಘ್ರದಲ್ಲೇ ಲಭ್ಯವಿರುತ್ತವೆ"}</h2>
                <p>
                    ${isEnglish
                        ? "Hands-on activities for this topic are being prepared."
                        : "ಈ ವಿಷಯದ ಪ್ರಾಯೋಗಿಕ ಚಟುವಟಿಕೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ."}
                </p>
                <button class="btn btn-secondary" onclick="renderActivityMenu()">
                    ← ${isEnglish ? "Back to Activities" : "ಚಟುವಟಿಕೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ"}
                </button>
            </div>
        `;
        return;
    }

    const activityContent = lesson[currentLessonLanguage];

    let activitiesHTML = "";

    activityContent.activities.forEach((activity, index) => {

        const stepsHTML = activity.steps.map(step => `
            <li>${step}</li>
        `).join("");

        activitiesHTML += `
            <div class="hands-on-card">

                <div class="hands-on-card-heading">
                    <span class="hands-on-number">${index + 1}</span>
                    <h3>${activity.title}</h3>
                </div>

                <div class="hands-on-materials">
                    <strong>🧰 ${isEnglish ? "Materials Required" : "ಬೇಕಾದ ಸಾಮಗ್ರಿಗಳು"}</strong>
                    <p>${activity.materials}</p>
                </div>

                <div class="hands-on-steps">
                    <strong>📋 ${isEnglish ? "Follow These Steps" : "ಈ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ"}</strong>
                    <ol>
                        ${stepsHTML}
                    </ol>
                </div>

                <div class="hands-on-observation">
                    <strong>💡 ${isEnglish ? "Think and Observe" : "ಯೋಚಿಸಿ ಮತ್ತು ಗಮನಿಸಿ"}</strong>
                    <p>${activity.observe}</p>
                </div>

            </div>
        `;
    });

    content.innerHTML = `
        <div class="hands-on-container">

            <button class="btn btn-secondary hands-on-back"
                    onclick="renderActivityMenu()">
                ← ${isEnglish ? "Back to Activities" : "ಚಟುವಟಿಕೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ"}
            </button>

            <div class="activity-header">
                <span class="activity-label">VIDYASETU HANDS-ON ZONE</span>
                <h2>${activityContent.title}</h2>
                <p>
                    ${isEnglish
                        ? "Try these activities with the help of your teacher."
                        : "ನಿಮ್ಮ ಶಿಕ್ಷಕರ ಸಹಾಯದಿಂದ ಈ ಚಟುವಟಿಕೆಗಳನ್ನು ಮಾಡಿ."}
                </p>
            </div>

            <div class="hands-on-grid">
                ${activitiesHTML}
            </div>

        </div>
    `;
}

// ==========================================
// ACTIVITY 2 - CHOOSE THE CORRECT ANSWER
// ==========================================

function startChoiceActivity() {

    choiceActivityIndex = 0;
    choiceActivityScore = 0;

    renderChoiceQuestion();
}


function renderChoiceQuestion() {

    const questions = quizData[currentLessonTopic];

    if (!questions) return;

    const q = questions[choiceActivityIndex];

    if (!q) return;

    const questionText =
        currentLessonLanguage === "kn" ? q.kn : q.q;

    document.getElementById("lessonContent").innerHTML = `
        <div class="activity-header">
            <span class="activity-label">ACTIVITY 2 OF 3</span>
            <h2>${currentLessonLanguage === "en" ? "Choose the Correct Answer" : "ಸರಿಯಾದ ಉತ್ತರ ಆಯ್ಕೆಮಾಡಿ"}</h2>
            <p>${currentLessonLanguage === "en" ? "Select the correct option." : "ಸರಿಯಾದ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ."}</p>
        </div>

        <div class="activity-progress">
            <span>${currentLessonLanguage === "en" ? "Question" : "ಪ್ರಶ್ನೆ"} ${choiceActivityIndex + 1} / 5</span>
            <span>${currentLessonLanguage === "en" ? "Score" : "ಅಂಕಗಳು"}: ${choiceActivityScore}</span>
        </div>

        <div class="quiz-question-card">
            <h3>${questionText}</h3>

            <div class="choice-options">
                ${q.options.map((option, index) => `
                    <button class="choice-option"
                        onclick="checkChoiceAnswer(${index})">
                        <span>${String.fromCharCode(65 + index)}</span>
                        ${option}
                    </button>
                `).join("")}
            </div>

            <div id="choiceFeedback" class="activity-feedback">
                ${currentLessonLanguage === "en" ? "Choose your answer." : "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ."}
            </div>
        </div>

        <div class="activity-actions">
            <button class="btn btn-secondary" onclick="renderActivityMenu()">
                ← ${currentLessonLanguage === "en" ? "All Activities" : "ಎಲ್ಲಾ ಚಟುವಟಿಕೆಗಳು"}
            </button>
        </div>
    `;
}


function checkChoiceAnswer(selectedIndex) {

    const q = quizData[currentLessonTopic][choiceActivityIndex];

    const buttons = document.querySelectorAll(".choice-option");

    buttons.forEach(button => button.disabled = true);

    if (selectedIndex === q.answer) {

        choiceActivityScore++;

        buttons[selectedIndex].classList.add("choice-correct");

        document.getElementById("choiceFeedback").textContent =
            currentLessonLanguage === "en"
                ? "Correct! " + q.explanation
                : "ಸರಿಯಾದ ಉತ್ತರ! " + q.explanation;

        document.getElementById("choiceFeedback").className =
            "activity-feedback correct";

    } else {

        buttons[selectedIndex].classList.add("choice-incorrect");
        buttons[q.answer].classList.add("choice-correct");

        document.getElementById("choiceFeedback").textContent =
            currentLessonLanguage === "en"
                ? "Incorrect. " + q.explanation
                : "ತಪ್ಪಾದ ಉತ್ತರ. " + q.explanation;

        document.getElementById("choiceFeedback").className =
            "activity-feedback incorrect";
    }

    const nextButton = document.createElement("button");

    nextButton.className = "btn btn-primary";
    nextButton.textContent =
        choiceActivityIndex === 4
            ? (currentLessonLanguage === "en" ? "See Result" : "ಫಲಿತಾಂಶ ನೋಡಿ")
            : (currentLessonLanguage === "en" ? "Next Question →" : "ಮುಂದಿನ ಪ್ರಶ್ನೆ →");

    nextButton.onclick = nextChoiceQuestion;

    document.querySelector(".activity-actions").appendChild(nextButton);
}


function nextChoiceQuestion() {

    choiceActivityIndex++;

    if (choiceActivityIndex >= 5) {

        document.getElementById("lessonContent").innerHTML = `
            <div class="activity-complete">
                <div class="activity-trophy">🏆</div>
                <h2>${currentLessonLanguage === "en" ? "Activity Completed!" : "ಚಟುವಟಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆ!"}</h2>
                <p>${currentLessonLanguage === "en" ? "Your score is:" : "ನಿಮ್ಮ ಅಂಕಗಳು:"}</p>
                <strong>${choiceActivityScore} / 5</strong>
                <div class="activity-actions">
                    <button class="btn btn-primary" onclick="startChoiceActivity()">
                        ↻ ${currentLessonLanguage === "en" ? "Try Again" : "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ"}
                    </button>
                    <button class="btn btn-secondary" onclick="renderActivityMenu()">
                        ${currentLessonLanguage === "en" ? "All Activities" : "ಎಲ್ಲಾ ಚಟುವಟಿಕೆಗಳು"}
                    </button>
                </div>
            </div>
        `;

        return;
    }

    renderChoiceQuestion();
}

// ==========================================
// VIDYASETU - QUIZ & ASSESSMENT
// ==========================================

function renderQuiz() {

    const questions = quizData[currentLessonTopic];

    if (!questions) return;

    document.getElementById("lessonContent").innerHTML = `
        <div class="activity-header">
            <span class="activity-label">ASSESSMENT</span>
            <h2>${currentLessonLanguage === "en" ? "Test Your Knowledge" : "ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ"}</h2>
            <p>${currentLessonLanguage === "en" ? "Answer all five questions. Each correct answer carries one mark." : "ಎಲ್ಲಾ ಐದು ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ಪ್ರತಿ ಸರಿಯಾದ ಉತ್ತರಕ್ಕೆ ಒಂದು ಅಂಕ."}</p>
        </div>

        <div class="quiz-instructions">
            <strong>${currentLessonLanguage === "en" ? "Instructions" : "ಸೂಚನೆಗಳು"}</strong>
            <p>${currentLessonLanguage === "en" ? "Choose one answer for each question. Submit when you have finished." : "ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಒಂದು ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಮುಗಿದ ನಂತರ ಸಲ್ಲಿಸಿ."}</p>
            <span>5 ${currentLessonLanguage === "en" ? "Questions" : "ಪ್ರಶ್ನೆಗಳು"} · 5 ${currentLessonLanguage === "en" ? "Marks" : "ಅಂಕಗಳು"}</span>
        </div>

        <form id="lessonQuizForm" onsubmit="submitLessonQuiz(event)">

            ${questions.map((q, index) => `
                <div class="quiz-question-card">
                    <div class="quiz-question-number">
                        ${currentLessonLanguage === "en" ? "QUESTION" : "ಪ್ರಶ್ನೆ"} ${index + 1}
                    </div>

                    <h3>${currentLessonLanguage === "en" ? q.q : q.kn}</h3>

                    <div class="quiz-options">
                        ${q.options.map((option, optionIndex) => `
                            <label class="quiz-option">
                                <input type="radio"
                                    name="quizQuestion${index}"
                                    value="${optionIndex}">
                                <span class="quiz-option-letter">${String.fromCharCode(65 + optionIndex)}</span>
                                <span>${option}</span>
                            </label>
                        `).join("")}
                    </div>
                </div>
            `).join("")}

            <div class="quiz-submit-area">
                <p>${currentLessonLanguage === "en" ? "Check that you have answered all questions." : "ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿದ್ದೀರಾ ಎಂದು ಪರಿಶೀಲಿಸಿ."}</p>

                <button type="submit" class="btn btn-primary">
                    📝 ${currentLessonLanguage === "en" ? "Submit Assessment" : "ಮೌಲ್ಯಮಾಪನ ಸಲ್ಲಿಸಿ"}
                </button>
            </div>
        </form>
    `;
}


function submitLessonQuiz(event) {

    event.preventDefault();

    const questions = quizData[currentLessonTopic];
    let score = 0;
    let unanswered = [];

    questions.forEach((q, index) => {

        const selected = document.querySelector(
            `input[name="quizQuestion${index}"]:checked`
        );

        if (!selected) {
            unanswered.push(index + 1);
        } else if (Number(selected.value) === q.answer) {
            score++;
        }
    });

    if (unanswered.length > 0) {

        alert(
            currentLessonLanguage === "en"
                ? `Please answer question(s): ${unanswered.join(", ")}`
                : `ದಯವಿಟ್ಟು ಈ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ: ${unanswered.join(", ")}`
        );

        return;
    }

    const percentage = Math.round((score / questions.length) * 100);

    const resultMessage =
        percentage === 100
            ? (currentLessonLanguage === "en" ? "Outstanding! Perfect score!" : "ಅದ್ಭುತ! ಪೂರ್ಣ ಅಂಕಗಳು!")
            : percentage >= 60
                ? (currentLessonLanguage === "en" ? "Good work! Keep practising." : "ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ.")
                : (currentLessonLanguage === "en" ? "Keep learning. You can try again!" : "ಕಲಿಯುವುದನ್ನು ಮುಂದುವರಿಸಿ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ!");

    const resultHTML = `
        <div class="quiz-result-card">
            <div class="activity-trophy">${percentage >= 60 ? "🏆" : "📚"}</div>

            <h2>${currentLessonLanguage === "en" ? "Assessment Result" : "ಮೌಲ್ಯಮಾಪನ ಫಲಿತಾಂಶ"}</h2>

            <div class="quiz-result-score">${score} / ${questions.length}</div>

            <div class="quiz-result-percentage">${percentage}%</div>

            <h3>${resultMessage}</h3>

            <p>${currentLessonLanguage === "en" ? "Correct answers" : "ಸರಿಯಾದ ಉತ್ತರಗಳು"}: ${score}</p>
            <p>${currentLessonLanguage === "en" ? "Incorrect answers" : "ತಪ್ಪಾದ ಉತ್ತರಗಳು"}: ${questions.length - score}</p>
        </div>

        <h3 class="answer-review-heading">
            ${currentLessonLanguage === "en" ? "Answer Review" : "ಉತ್ತರಗಳ ಪರಿಶೀಲನೆ"}
        </h3>

        ${questions.map((q, index) => {

            const selected = Number(
                document.querySelector(`input[name="quizQuestion${index}"]:checked`).value
            );

            const isCorrect = selected === q.answer;

            return `
                <div class="answer-review ${isCorrect ? "review-correct" : "review-incorrect"}">
                    <strong>${index + 1}. ${currentLessonLanguage === "en" ? q.q : q.kn}</strong>

                    <p>
                        ${currentLessonLanguage === "en" ? "Your answer" : "ನಿಮ್ಮ ಉತ್ತರ"}:
                        ${q.options[selected]}
                    </p>

                    <p>
                        ${currentLessonLanguage === "en" ? "Correct answer" : "ಸರಿಯಾದ ಉತ್ತರ"}:
                        <strong>${q.options[q.answer]}</strong>
                    </p>

                    <p class="answer-explanation">${q.explanation}</p>

                    <span>${isCorrect ? "✓ " + (currentLessonLanguage === "en" ? "Correct" : "ಸರಿ") : "✗ " + (currentLessonLanguage === "en" ? "Incorrect" : "ತಪ್ಪು")}</span>
                </div>
            `;
        }).join("")}

        <div class="activity-actions">
            <button class="btn btn-primary" onclick="renderQuiz()">
                ↻ ${currentLessonLanguage === "en" ? "Retake Quiz" : "ಮತ್ತೆ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ"}
            </button>
        </div>
    `;

    document.getElementById("lessonContent").innerHTML = resultHTML;
}
// ==========================================
// VIDYASETU - WORKSHEET RENDERING
// ==========================================

const worksheetContent = {

    "Two-Dimensional (2D) Shapes": {
        en: {
            title: "2D Shapes - Practice Worksheet",
            questions: [
                "Draw a triangle and mark its three corners.",
                "Draw a rectangle and show its four sides.",
                "Draw a quadrilateral and mark its two diagonals.",
                "Look around your classroom. Write the names of two objects whose outlines are circular.",
                "Draw two different shapes that have four sides."
            ]
        },
        kn: {
            title: "2D ಆಕಾರಗಳು - ಅಭ್ಯಾಸ ಪತ್ರಿಕೆ",
            questions: [
                "ಒಂದು ತ್ರಿಭುಜವನ್ನು ಚಿತ್ರಿಸಿ ಅದರ ಮೂರು ಮೂಲೆಗಳನ್ನು ಗುರುತಿಸಿ.",
                "ಒಂದು ಆಯತವನ್ನು ಚಿತ್ರಿಸಿ ಅದರ ನಾಲ್ಕು ಬದಿಗಳನ್ನು ತೋರಿಸಿ.",
                "ಒಂದು ಚತುರ್ಭುಜವನ್ನು ಚಿತ್ರಿಸಿ ಅದರ ಎರಡು ಕರ್ಣಗಳನ್ನು ಗುರುತಿಸಿ.",
                "ನಿಮ್ಮ ತರಗತಿಯಲ್ಲಿ ವೃತ್ತಾಕಾರದ ಅಂಚು ಹೊಂದಿರುವ ಎರಡು ವಸ್ತುಗಳ ಹೆಸರು ಬರೆಯಿರಿ.",
                "ನಾಲ್ಕು ಬದಿಗಳನ್ನು ಹೊಂದಿರುವ ಎರಡು ವಿಭಿನ್ನ ಆಕಾರಗಳನ್ನು ಚಿತ್ರಿಸಿ."
            ]
        }
    },

    "Three-Dimensional (3D) Shapes": {
        en: {
            title: "3D Shapes - Practice Worksheet",
            questions: [
                "Draw a cube and label it.",
                "Write two examples of cylindrical objects found at home.",
                "What is the difference between a solid cylinder and a hollow cylinder?",
                "Which 3D shape would you use to describe a football?",
                "Draw an object that has a cone-shaped part."
            ]
        },
        kn: {
            title: "3D ಆಕಾರಗಳು - ಅಭ್ಯಾಸ ಪತ್ರಿಕೆ",
            questions: [
                "ಒಂದು ಘನಾಕೃತಿಯನ್ನು ಚಿತ್ರಿಸಿ ಅದರ ಹೆಸರನ್ನು ಬರೆಯಿರಿ.",
                "ಮನೆಯಲ್ಲಿ ಕಾಣಸಿಗುವ ಸಿಲಿಂಡರ್ ಆಕಾರದ ಎರಡು ವಸ್ತುಗಳ ಹೆಸರು ಬರೆಯಿರಿ.",
                "ಘನ ಸಿಲಿಂಡರ್ ಮತ್ತು ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
                "ಫುಟ್‌ಬಾಲ್ ಯಾವ 3D ಆಕಾರವನ್ನು ಹೋಲುತ್ತದೆ?",
                "ಶಂಕು ಆಕಾರದ ಭಾಗವನ್ನು ಹೊಂದಿರುವ ಒಂದು ವಸ್ತುವನ್ನು ಚಿತ್ರಿಸಿ."
            ]
        }
    },

    "Addition Without Carrying": {
        en: {
            title: "Addition Without Carrying - Practice Worksheet",
            questions: [
                "Write 526 in expanded form.",
                "What is the place value of 7 in 374?",
                "Arrange these numbers vertically according to their place values: 245 and 132.",
                "A library has 213 storybooks and 124 science books. How many books are there altogether?",
                "Create your own three-digit addition problem without carrying and solve it."
            ]
        },
        kn: {
            title: "ಕೈಸೇರಿಸದ ಸಂಕಲನ - ಅಭ್ಯಾಸ ಪತ್ರಿಕೆ",
            questions: [
                "526 ಅನ್ನು ವಿಸ್ತೃತ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.",
                "374 ರಲ್ಲಿ 7 ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?",
                "245 ಮತ್ತು 132 ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ಥಾನಬೆಲೆಗೆ ಅನುಗುಣವಾಗಿ ಲಂಬವಾಗಿ ಬರೆಯಿರಿ.",
                "ಒಂದು ಗ್ರಂಥಾಲಯದಲ್ಲಿ 213 ಕಥೆ ಪುಸ್ತಕಗಳು ಮತ್ತು 124 ವಿಜ್ಞಾನ ಪುಸ್ತಕಗಳಿವೆ. ಒಟ್ಟು ಎಷ್ಟು ಪುಸ್ತಕಗಳಿವೆ?",
                "ಕೈಸೇರಿಸದ ಮೂರು ಅಂಕಿಗಳ ಒಂದು ಸಂಕಲನದ ಪ್ರಶ್ನೆಯನ್ನು ರಚಿಸಿ ಬಿಡಿಸಿ."
            ]
        }
    },

    "Addition With Carrying": {
        en: {
            title: "Addition With Carrying - Practice Worksheet",
            questions: [
                "In the addition 58 + 27, explain why regrouping is needed.",
                "When 8 + 7 is added, how many tens are formed?",
                "Complete the statement: 1 ten = ____ units.",
                "A shop sold 186 pencils in the morning and 257 in the evening. How many pencils were sold?",
                "Create a three-digit addition problem that requires carrying in both the units and tens places."
            ]
        },
        kn: {
            title: "ಕೈಸೇರಿಸಿ ಸಂಕಲನ - ಅಭ್ಯಾಸ ಪತ್ರಿಕೆ",
            questions: [
                "58 + 27 ಸಂಕಲನದಲ್ಲಿ ಮರುಗುಂಪುಗೊಳಿಸುವಿಕೆ ಏಕೆ ಅಗತ್ಯವೆಂದು ವಿವರಿಸಿ.",
                "8 + 7 ಕೂಡಿಸಿದಾಗ ಎಷ್ಟು ಹತ್ತುಗಳು ಉಂಟಾಗುತ್ತವೆ?",
                "ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: 1 ಹತ್ತು = ____ ಬಿಡಿ.",
                "ಒಂದು ಅಂಗಡಿಯಲ್ಲಿ ಬೆಳಿಗ್ಗೆ 186 ಪೆನ್ಸಿಲ್‌ಗಳು ಮತ್ತು ಸಂಜೆ 257 ಪೆನ್ಸಿಲ್‌ಗಳು ಮಾರಾಟವಾದವು. ಒಟ್ಟು ಎಷ್ಟು ಪೆನ್ಸಿಲ್‌ಗಳು ಮಾರಾಟವಾದವು?",
                "ಒಂದರ ಮತ್ತು ಹತ್ತರ ಎರಡೂ ಸ್ಥಾನಗಳಲ್ಲಿ ಕೈಸೇರಿಸುವ ಅಗತ್ಯವಿರುವ ಮೂರು ಅಂಕಿಗಳ ಸಂಕಲನದ ಪ್ರಶ್ನೆಯನ್ನು ರಚಿಸಿ."
            ]
        }
    }

};


// Display worksheet
function renderWorksheet() {

    const contentArea = document.getElementById("lessonContent");
    const worksheet = worksheetContent[currentLessonTopic];

    if (!contentArea) return;

    if (!worksheet) {
        contentArea.innerHTML = `
            <div class="topics-coming-soon">
                <h2>Worksheet Coming Soon</h2>
                <p>We are preparing this worksheet.</p>
            </div>
        `;
        return;
    }

    const data = worksheet[currentLessonLanguage];

    contentArea.innerHTML = `
        <div class="worksheet-header">
            <span class="activity-label">CLASSROOM PRACTICE</span>
            <h2>${data.title}</h2>
            <p>VidyaSetu | Class ${selectedClass} Mathematics</p>
        </div>

        <div class="worksheet-details">
            <div>Name: __________________________</div>
            <div>Date: __________________</div>
        </div>

        <div class="worksheet-instructions">
            ${currentLessonLanguage === "en"
                ? "Instructions: Read each question carefully and write your answers in the spaces provided."
                : "ಸೂಚನೆಗಳು: ಪ್ರತಿಯೊಂದು ಪ್ರಶ್ನೆಯನ್ನು ಗಮನವಿಟ್ಟು ಓದಿ, ನೀಡಿರುವ ಜಾಗದಲ್ಲಿ ಉತ್ತರ ಬರೆಯಿರಿ."}
        </div>

        <div class="worksheet-questions">
            ${data.questions.map((question, index) => `
                <div class="worksheet-question">
                    <strong>${index + 1}. ${question}</strong>
                    <div class="worksheet-answer-space"></div>
                </div>
            `).join("")}
        </div>

        <div class="worksheet-footer">
            ${currentLessonLanguage === "en"
                ? "Keep learning. Keep growing!"
                : "ಕಲಿಯುತ್ತಿರಿ. ಬೆಳೆಯುತ್ತಿರಿ!"}
        </div>

        <div class="worksheet-actions">
            <button class="btn btn-primary" onclick="printWorksheet()">
                🖨️ Print / Save as PDF
            </button>
        </div>
    `;
}


// Print or save worksheet as PDF
function printWorksheet() {

    const worksheet = document.getElementById("lessonContent");

    if (!worksheet) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print the worksheet.");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>VidyaSetu Worksheet</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    color: #17263C;
                    padding: 30px;
                    line-height: 1.7;
                }

                h2 {
                    color: #2457A6;
                    margin-bottom: 8px;
                }

                .worksheet-header {
                    text-align: center;
                    border-bottom: 2px solid #2457A6;
                    padding-bottom: 15px;
                }

                .worksheet-details {
                    display: flex;
                    justify-content: space-between;
                    gap: 20px;
                    margin: 25px 0;
                    flex-wrap: wrap;
                }

                .worksheet-instructions {
                    padding: 12px;
                    background: #f0f4fa;
                    margin-bottom: 20px;
                }

                .worksheet-question {
                    margin: 24px 0;
                    page-break-inside: avoid;
                }

                .worksheet-answer-space {
                    height: 55px;
                    border-bottom: 1px solid #999;
                    margin-top: 8px;
                }

                .worksheet-footer {
                    text-align: center;
                    margin-top: 35px;
                    font-weight: bold;
                }

                .worksheet-actions {
                    display: none;
                }

                @media print {
                    body { padding: 10px; }
                }
            </style>
        </head>

        <body>
            ${worksheet.innerHTML}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    printWindow.document.close();
}

// ==========================================
// VIDYASETU - HANDS-ON ACTIVITIES
// CLASS 3 - TEXTBOOK BASED
// ==========================================

const handsOnData = {

    "Two-Dimensional (2D) Shapes": {
        en: {
            title: "Explore Shapes with Your Hands",
            activities: [
                {
                    title: "1. Fold and Discover",
                    materials: "A square sheet of paper",
                    steps: [
                        "Take a square sheet of paper.",
                        "Fold it diagonally.",
                        "Open the paper carefully.",
                        "Observe the line formed by the fold."
                    ],
                    observe: "Can you identify the two parts formed by the fold?"
                },
                {
                    title: "2. Cut and Create",
                    materials: "Paper, pencil and child-safe scissors",
                    steps: [
                        "Fold a sheet of paper in half.",
                        "Draw half of a simple shape near the folded edge.",
                        "Cut along the line with the help of an adult.",
                        "Open the paper and observe the shape."
                    ],
                    observe: "What complete shape did you create?"
                },
                {
                    title: "3. Make Shapes on a Dot-Grid",
                    materials: "Dot-grid paper and pencil",
                    steps: [
                        "Take a sheet with dots arranged in rows.",
                        "Join selected dots using straight lines.",
                        "Try making a kite or a star.",
                        "Now use a curved line to draw a leaf or a flower."
                    ],
                    observe: "Which shapes did you make using straight lines and curves?"
                },
                {
                    title: "4. Build with Coins and Bangles",
                    materials: "A few coins and bangles",
                    steps: [
                        "Place coins one above another carefully.",
                        "Observe the shape formed.",
                        "Now place bangles one above another.",
                        "Compare the two arrangements."
                    ],
                    observe: "Which arrangement forms a solid cylinder? Which forms a hollow cylinder?"
                },
                {
                    title: "5. Tangram Challenge",
                    materials: "A seven-piece tangram set or paper tangram pieces",
                    steps: [
                        "Take all seven tangram pieces.",
                        "Arrange the pieces to make a new figure.",
                        "Try changing the positions of the pieces.",
                        "Create another figure using the same pieces."
                    ],
                    observe: "How many different figures can you create?"
                },
                {
                    title: "6. Try Tiling",
                    materials: "Several paper cut-outs of the same shape",
                    steps: [
                        "Take several cut-outs of the same shape.",
                        "Arrange them side by side on a flat surface.",
                        "Try to cover the surface completely.",
                        "Look carefully for gaps between the pieces."
                    ],
                    observe: "Can you cover the region without leaving gaps?"
                }
            ]
        },

        kn: {
            title: "ಕೈಯಾರೆ ಆಕಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            activities: [
                {
                    title: "1. ಮಡಿಸಿ ಮತ್ತು ಕಂಡುಹಿಡಿಯಿರಿ",
                    materials: "ಒಂದು ಚೌಕಾಕಾರದ ಕಾಗದ",
                    steps: [
                        "ಒಂದು ಚೌಕಾಕಾರದ ಕಾಗದವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಅದನ್ನು ಕರ್ಣದ ಉದ್ದಕ್ಕೂ ಮಡಿಸಿ.",
                        "ಕಾಗದವನ್ನು ನಿಧಾನವಾಗಿ ತೆರೆಯಿರಿ.",
                        "ಮಡಿಸಿದಾಗ ಉಂಟಾದ ರೇಖೆಯನ್ನು ಗಮನಿಸಿ."
                    ],
                    observe: "ಮಡಿಸಿದ ರೇಖೆಯಿಂದ ಉಂಟಾದ ಎರಡು ಭಾಗಗಳನ್ನು ಗುರುತಿಸಬಹುದೇ?"
                },
                {
                    title: "2. ಕತ್ತರಿಸಿ ಆಕಾರ ರಚಿಸಿ",
                    materials: "ಕಾಗದ, ಪೆನ್ಸಿಲ್ ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಸುರಕ್ಷಿತವಾದ ಕತ್ತರಿ",
                    steps: [
                        "ಒಂದು ಕಾಗದವನ್ನು ಅರ್ಧಕ್ಕೆ ಮಡಿಸಿ.",
                        "ಮಡಿಸಿದ ಅಂಚಿನ ಹತ್ತಿರ ಸರಳ ಆಕಾರದ ಅರ್ಧ ಭಾಗವನ್ನು ಬಿಡಿಸಿ.",
                        "ಹಿರಿಯರ ಸಹಾಯದಿಂದ ರೇಖೆಯ ಉದ್ದಕ್ಕೂ ಕತ್ತರಿಸಿ.",
                        "ಕಾಗದವನ್ನು ತೆರೆದು ಆಕಾರವನ್ನು ಗಮನಿಸಿ."
                    ],
                    observe: "ನೀವು ಯಾವ ಪೂರ್ಣ ಆಕಾರವನ್ನು ರಚಿಸಿದ್ದೀರಿ?"
                },
                {
                    title: "3. ಚುಕ್ಕೆಗಳ ಜಾಲದಲ್ಲಿ ಆಕಾರಗಳನ್ನು ರಚಿಸಿ",
                    materials: "ಚುಕ್ಕೆಗಳ ಜಾಲವಿರುವ ಕಾಗದ ಮತ್ತು ಪೆನ್ಸಿಲ್",
                    steps: [
                        "ಸಾಲುಗಳಲ್ಲಿ ಚುಕ್ಕೆಗಳಿರುವ ಕಾಗದವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಆಯ್ದ ಚುಕ್ಕೆಗಳನ್ನು ನೇರ ರೇಖೆಗಳಿಂದ ಸೇರಿಸಿ.",
                        "ಗಾಳಿಪಟ ಅಥವಾ ನಕ್ಷತ್ರವನ್ನು ರಚಿಸಲು ಪ್ರಯತ್ನಿಸಿ.",
                        "ಈಗ ಬಾಗಿದ ರೇಖೆಯಿಂದ ಎಲೆ ಅಥವಾ ಹೂವನ್ನು ಬಿಡಿಸಿ."
                    ],
                    observe: "ನೇರ ಮತ್ತು ಬಾಗಿದ ರೇಖೆಗಳಿಂದ ಯಾವ ಆಕಾರಗಳನ್ನು ರಚಿಸಿದ್ದೀರಿ?"
                },
                {
                    title: "4. ನಾಣ್ಯಗಳು ಮತ್ತು ಬಳೆಗಳಿಂದ ರಚಿಸಿ",
                    materials: "ಕೆಲವು ನಾಣ್ಯಗಳು ಮತ್ತು ಬಳೆಗಳು",
                    steps: [
                        "ನಾಣ್ಯಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಿ.",
                        "ಉಂಟಾದ ಆಕಾರವನ್ನು ಗಮನಿಸಿ.",
                        "ಈಗ ಬಳೆಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಿ.",
                        "ಎರಡೂ ಜೋಡಣೆಗಳನ್ನು ಹೋಲಿಸಿ."
                    ],
                    observe: "ಯಾವ ಜೋಡಣೆಯಿಂದ ಘನ ಸಿಲಿಂಡರ್ ಉಂಟಾಗುತ್ತದೆ? ಯಾವುದು ಟೊಳ್ಳಾದ ಸಿಲಿಂಡರ್ ಉಂಟುಮಾಡುತ್ತದೆ?"
                },
                {
                    title: "5. ಟ್ಯಾಂಗ್ರಾಮ್ ಸವಾಲು",
                    materials: "ಏಳು ತುಂಡುಗಳ ಟ್ಯಾಂಗ್ರಾಮ್ ಅಥವಾ ಕಾಗದದ ತುಂಡುಗಳು",
                    steps: [
                        "ಏಳು ಟ್ಯಾಂಗ್ರಾಮ್ ತುಂಡುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಅವುಗಳನ್ನು ಜೋಡಿಸಿ ಹೊಸ ಆಕೃತಿಯನ್ನು ರಚಿಸಿ.",
                        "ತುಂಡುಗಳ ಸ್ಥಾನವನ್ನು ಬದಲಾಯಿಸಿ ನೋಡಿ.",
                        "ಅದೇ ತುಂಡುಗಳಿಂದ ಮತ್ತೊಂದು ಆಕೃತಿಯನ್ನು ರಚಿಸಿ."
                    ],
                    observe: "ನೀವು ಎಷ್ಟು ವಿಭಿನ್ನ ಆಕೃತಿಗಳನ್ನು ರಚಿಸಬಹುದು?"
                },
                {
                    title: "6. ಅಂಚುಗಳನ್ನು ಜೋಡಿಸಿ ನೋಡಿ",
                    materials: "ಒಂದೇ ಆಕಾರದ ಹಲವಾರು ಕಾಗದದ ತುಂಡುಗಳು",
                    steps: [
                        "ಒಂದೇ ಆಕಾರದ ಹಲವಾರು ಕಾಗದದ ತುಂಡುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಅವುಗಳನ್ನು ಸಮತಟ್ಟಾದ ಮೇಲ್ಮೈಯಲ್ಲಿ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಜೋಡಿಸಿ.",
                        "ಮೇಲ್ಮೈಯನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಮುಚ್ಚಲು ಪ್ರಯತ್ನಿಸಿ.",
                        "ತುಂಡುಗಳ ನಡುವೆ ಖಾಲಿ ಜಾಗವಿದೆಯೇ ಎಂದು ಗಮನಿಸಿ."
                    ],
                    observe: "ಯಾವುದೇ ಖಾಲಿ ಜಾಗವಿಲ್ಲದೆ ಆ ಪ್ರದೇಶವನ್ನು ಮುಚ್ಚಬಹುದೇ?"
                }
            ]
        }
    },

    "Three-Dimensional (3D) Shapes": {
        en: {
            title: "Explore Solid and Hollow Shapes",
            activities: [
                {
                    title: "1. Coin Tower",
                    materials: "Coins",
                    steps: [
                        "Take a few coins.",
                        "Place one coin above another.",
                        "Continue making a small tower.",
                        "Observe the shape formed."
                    ],
                    observe: "What kind of cylinder does the coin tower form?"
                },
                {
                    title: "2. Bangle Tower",
                    materials: "Bangles",
                    steps: [
                        "Take a few bangles.",
                        "Place them one above another.",
                        "Observe the space inside the arrangement.",
                        "Compare it with your coin tower."
                    ],
                    observe: "How is this arrangement different from the coin tower?"
                }
            ]
        },
        kn: {
            title: "ಘನ ಮತ್ತು ಟೊಳ್ಳಾದ ಆಕಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            activities: [
                {
                    title: "1. ನಾಣ್ಯಗಳ ಗೋಪುರ",
                    materials: "ನಾಣ್ಯಗಳು",
                    steps: [
                        "ಕೆಲವು ನಾಣ್ಯಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಒಂದು ನಾಣ್ಯವನ್ನು ಮತ್ತೊಂದರ ಮೇಲಿಡಿ.",
                        "ಹೀಗೆ ಸಣ್ಣ ಗೋಪುರವನ್ನು ರಚಿಸಿ.",
                        "ಉಂಟಾದ ಆಕಾರವನ್ನು ಗಮನಿಸಿ."
                    ],
                    observe: "ನಾಣ್ಯಗಳ ಗೋಪುರದಿಂದ ಯಾವ ರೀತಿಯ ಸಿಲಿಂಡರ್ ಉಂಟಾಗುತ್ತದೆ?"
                },
                {
                    title: "2. ಬಳೆಗಳ ಗೋಪುರ",
                    materials: "ಬಳೆಗಳು",
                    steps: [
                        "ಕೆಲವು ಬಳೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಅವುಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಿ.",
                        "ಜೋಡಣೆಯ ಒಳಗಿನ ಜಾಗವನ್ನು ಗಮನಿಸಿ.",
                        "ನಾಣ್ಯಗಳ ಗೋಪುರದೊಂದಿಗೆ ಹೋಲಿಸಿ."
                    ],
                    observe: "ಈ ಜೋಡಣೆ ನಾಣ್ಯಗಳ ಗೋಪುರಕ್ಕಿಂತ ಹೇಗೆ ಭಿನ್ನವಾಗಿದೆ?"
                }
            ]
        }
    },

    "Addition Without Carrying": {
        en: {
            title: "Learn Addition with Objects",
            activities: [
                {
                    title: "1. Add Using Place-Value Cards",
                    materials: "Number cards showing hundreds, tens and units",
                    steps: [
                        "Make the number 243 using place-value cards.",
                        "Make the number 125 using another set.",
                        "Keep hundreds, tens and units in their correct columns.",
                        "Add the units, tens and hundreds separately."
                    ],
                    observe: "What total do you get? Did you need to carry any number?"
                },
                {
                    title: "2. Make Your Own Addition",
                    materials: "Paper, pencil and number cards",
                    steps: [
                        "Choose any two three-digit numbers.",
                        "Make sure the addition does not require carrying.",
                        "Write the numbers in hundreds, tens and units columns.",
                        "Add each column carefully."
                    ],
                    observe: "Can you create another addition problem without carrying?"
                }
            ]
        },
        kn: {
            title: "ವಸ್ತುಗಳನ್ನು ಬಳಸಿ ಸಂಕಲನ ಕಲಿಯಿರಿ",
            activities: [
                {
                    title: "1. ಸ್ಥಾನಬೆಲೆ ಕಾರ್ಡ್‌ಗಳಿಂದ ಸಂಕಲನ",
                    materials: "ನೂರರ, ಹತ್ತರ ಮತ್ತು ಒಂದರ ಸ್ಥಾನಬೆಲೆ ಕಾರ್ಡ್‌ಗಳು",
                    steps: [
                        "ಸ್ಥಾನಬೆಲೆ ಕಾರ್ಡ್‌ಗಳಿಂದ 243 ಸಂಖ್ಯೆಯನ್ನು ರಚಿಸಿ.",
                        "ಮತ್ತೊಂದು ಕಾರ್ಡ್‌ಗಳ ಗುಂಪಿನಿಂದ 125 ಸಂಖ್ಯೆಯನ್ನು ರಚಿಸಿ.",
                        "ನೂರರ, ಹತ್ತರ ಮತ್ತು ಒಂದರ ಸ್ಥಾನಗಳನ್ನು ಸರಿಯಾಗಿ ಜೋಡಿಸಿ.",
                        "ಒಂದರ, ಹತ್ತರ ಮತ್ತು ನೂರರ ಅಂಕೆಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಕೂಡಿಸಿ."
                    ],
                    observe: "ನಿಮಗೆ ಯಾವ ಮೊತ್ತ ಸಿಕ್ಕಿತು? ಕೈಸೇರಿಸುವ ಅಗತ್ಯವಾಯಿತೇ?"
                },
                {
                    title: "2. ನಿಮ್ಮದೇ ಸಂಕಲನ ರಚಿಸಿ",
                    materials: "ಕಾಗದ, ಪೆನ್ಸಿಲ್ ಮತ್ತು ಸಂಖ್ಯೆಯ ಕಾರ್ಡ್‌ಗಳು",
                    steps: [
                        "ಯಾವುದೇ ಎರಡು ಮೂರು ಅಂಕಿಯ ಸಂಖ್ಯೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                        "ಕೈಸೇರಿಸುವ ಅಗತ್ಯವಿಲ್ಲದ ಸಂಕಲನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                        "ಸಂಖ್ಯೆಗಳನ್ನು ನೂರರ, ಹತ್ತರ ಮತ್ತು ಒಂದರ ಕಾಲಮ್‌ಗಳಲ್ಲಿ ಬರೆಯಿರಿ.",
                        "ಪ್ರತಿಯೊಂದು ಕಾಲಮ್ ಅನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಕೂಡಿಸಿ."
                    ],
                    observe: "ಕೈಸೇರಿಸದೆ ಮತ್ತೊಂದು ಸಂಕಲನದ ಪ್ರಶ್ನೆಯನ್ನು ರಚಿಸಬಹುದೇ?"
                }
            ]
        }
    },

    "Addition With Carrying": {
        en: {
            title: "Discover Carrying in Addition",
            activities: [
                {
                    title: "1. Make a Group of Ten",
                    materials: "Small counters, seeds or sticks",
                    steps: [
                        "Take 8 small objects.",
                        "Add 7 more objects.",
                        "Count all the objects.",
                        "Group 10 objects together and keep the remaining objects separately."
                    ],
                    observe: "How many tens and units do you have now?"
                },
                {
                    title: "2. Show Carrying with Place-Value Columns",
                    materials: "Paper, pencil and small counters",
                    steps: [
                        "Draw two columns: TENS and UNITS.",
                        "Place 8 counters in the units column.",
                        "Add 7 more counters to the units column.",
                        "Exchange 10 units for 1 ten and write the remaining units."
                    ],
                    observe: "Why do we carry 1 ten to the tens column?"
                },
                {
                    title: "3. Create an Addition Story",
                    materials: "Paper and pencil",
                    steps: [
                        "Think of two groups of objects, such as books or pencils.",
                        "Choose numbers that need carrying when added.",
                        "Write a short story using those numbers.",
                        "Solve the addition using place-value columns."
                    ],
                    observe: "Can you explain where carrying was needed?"
                }
            ]
        },
        kn: {
            title: "ಸಂಕಲನದಲ್ಲಿ ಕೈಸೇರಿಸುವುದನ್ನು ತಿಳಿಯಿರಿ",
            activities: [
                {
                    title: "1. ಹತ್ತರ ಗುಂಪನ್ನು ರಚಿಸಿ",
                    materials: "ಸಣ್ಣ ವಸ್ತುಗಳು, ಬೀಜಗಳು ಅಥವಾ ಕಡ್ಡಿಗಳು",
                    steps: [
                        "8 ಸಣ್ಣ ವಸ್ತುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
                        "ಇನ್ನೂ 7 ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಿ.",
                        "ಎಲ್ಲಾ ವಸ್ತುಗಳನ್ನು ಎಣಿಸಿ.",
                        "10 ವಸ್ತುಗಳನ್ನು ಒಂದು ಗುಂಪಾಗಿ ಮಾಡಿ, ಉಳಿದ ವಸ್ತುಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಇಡಿ."
                    ],
                    observe: "ಈಗ ನಿಮ್ಮ ಬಳಿ ಎಷ್ಟು ದಶಕಗಳು ಮತ್ತು ಘಟಕಗಳಿವೆ?"
                },
                {
                    title: "2. ಸ್ಥಾನಬೆಲೆ ಕಾಲಮ್‌ಗಳಲ್ಲಿ ಕೈಸೇರಿಸುವುದನ್ನು ತೋರಿಸಿ",
                    materials: "ಕಾಗದ, ಪೆನ್ಸಿಲ್ ಮತ್ತು ಸಣ್ಣ ವಸ್ತುಗಳು",
                    steps: [
                        "ದಶಕಗಳು ಮತ್ತು ಘಟಕಗಳು ಎಂಬ ಎರಡು ಕಾಲಮ್‌ಗಳನ್ನು ಬರೆಯಿರಿ.",
                        "ಘಟಕಗಳ ಕಾಲಮ್‌ನಲ್ಲಿ 8 ವಸ್ತುಗಳನ್ನು ಇಡಿ.",
                        "ಘಟಕಗಳ ಕಾಲಮ್‌ಗೆ ಇನ್ನೂ 7 ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಿ.",
                        "10 ಘಟಕಗಳನ್ನು 1 ದಶಕವಾಗಿ ಬದಲಿಸಿ, ಉಳಿದ ಘಟಕಗಳನ್ನು ಬರೆಯಿರಿ."
                    ],
                    observe: "ದಶಕಗಳ ಕಾಲಮ್‌ಗೆ 1 ದಶಕವನ್ನು ಏಕೆ ಕೈಸೇರಿಸುತ್ತೇವೆ?"
                },
                {
                    title: "3. ಸಂಕಲನದ ಕಥೆಯನ್ನು ರಚಿಸಿ",
                    materials: "ಕಾಗದ ಮತ್ತು ಪೆನ್ಸಿಲ್",
                    steps: [
                        "ಪುಸ್ತಕಗಳು ಅಥವಾ ಪೆನ್ಸಿಲ್‌ಗಳಂತಹ ಎರಡು ಗುಂಪುಗಳ ವಸ್ತುಗಳನ್ನು ಕಲ್ಪಿಸಿಕೊಳ್ಳಿ.",
                        "ಕೂಡಿಸಿದಾಗ ಕೈಸೇರಿಸುವ ಅಗತ್ಯವಿರುವ ಸಂಖ್ಯೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                        "ಆ ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸಿ ಒಂದು ಚಿಕ್ಕ ಕಥೆಯನ್ನು ಬರೆಯಿರಿ.",
                        "ಸ್ಥಾನಬೆಲೆ ಕಾಲಮ್‌ಗಳನ್ನು ಬಳಸಿ ಸಂಕಲನವನ್ನು ಬಿಡಿಸಿ."
                    ],
                    observe: "ಎಲ್ಲಿ ಕೈಸೇರಿಸುವ ಅಗತ್ಯವಾಯಿತು ಎಂಬುದನ್ನು ವಿವರಿಸಬಹುದೇ?"
                }
            ]
        }
    }

};
