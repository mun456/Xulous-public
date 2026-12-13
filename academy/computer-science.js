// ==========================================
// XULOUS COMPUTER SCIENCE ACADEMY
// ==========================================

// CATEGORY INFORMATION

const categoryInfo = {
    "Computer Science Foundations": {
        subtitle: "START WITH THE BASICS",
        intro: "Computer science is the study of computation, information, and the systems that make modern technology possible. It helps us understand how computers receive instructions, process information, and solve problems. Before exploring advanced technology, it is important to understand the fundamental ideas behind computer systems.",
        objectives: [
            "Understand what computer science studies.",
            "Identify the difference between hardware and software.",
            "Understand how algorithms organize problem-solving.",
            "Recognize different programming languages.",
            "Explore the basic purpose of artificial intelligence."
        ],
        concepts: [
            {
                title: "Computational Thinking",
                text: "Breaking problems into smaller steps and finding logical ways to solve them."
            },
            {
                title: "Computer Systems",
                text: "Understanding how physical components and software work together."
            },
            {
                title: "Programming",
                text: "Writing instructions that tell computers what tasks to perform."
            },
            {
                title: "Artificial Intelligence",
                text: "Exploring computer systems that perform tasks associated with human intelligence."
            }
        ]
    },

    "Data and Binary": {
        subtitle: "UNDERSTANDING DIGITAL INFORMATION",
        intro: "Every digital device works with information. Computers represent text, numbers, images, audio, and other forms of information using digital data. This category introduces binary numbers, bits, bytes, and character encoding so you can understand how information is represented inside a computer.",
        objectives: [
            "Understand why computers use binary.",
            "Explain the meaning of bits and bytes.",
            "Recognize how characters can be represented using numbers.",
            "Understand how digital devices represent different types of data.",
            "Connect digital storage with information measurement."
        ],
        concepts: [
            {
                title: "Binary",
                text: "A number system that uses only two digits: 0 and 1."
            },
            {
                title: "Digital Units",
                text: "Bits and bytes are basic units used to represent and measure digital information."
            },
            {
                title: "Character Encoding",
                text: "Standards such as ASCII assign numerical codes to characters."
            },
            {
                title: "Data Representation",
                text: "Computers encode information into forms that digital systems can process."
            }
        ]
    },

    "Operating Systems": {
        subtitle: "THE SOFTWARE THAT MANAGES YOUR DEVICE",
        intro: "An operating system is essential software that manages a computer's resources and provides a way for applications to work with hardware. It helps coordinate memory, files, processors, and connected devices. This category explores the important components and responsibilities of operating systems.",
        objectives: [
            "Explain the purpose of an operating system.",
            "Understand the role of the kernel.",
            "Learn how files and folders are organized.",
            "Recognize why hardware needs device drivers.",
            "Understand how operating systems manage RAM."
        ],
        concepts: [
            {
                title: "System Management",
                text: "Operating systems coordinate hardware and software resources."
            },
            {
                title: "Kernel",
                text: "The central part of an operating system that manages important system resources."
            },
            {
                title: "File Organization",
                text: "File systems organize information so it can be stored and retrieved."
            },
            {
                title: "Memory Management",
                text: "The operating system manages how applications use available memory."
            }
        ]
    },

    "Computer Networks": {
        subtitle: "HOW DEVICES COMMUNICATE",
        intro: "Computer networks connect devices so they can exchange information and share resources. From a home Wi-Fi connection to the global internet, networks make communication between computers possible. This category introduces network devices, addresses, services, and the relationship between clients and servers.",
        objectives: [
            "Understand what makes a computer network.",
            "Explain the purpose of an IP address.",
            "Understand how DNS helps locate websites.",
            "Recognize the role of a router.",
            "Distinguish between clients and servers."
        ],
        concepts: [
            {
                title: "Connectivity",
                text: "Networks allow devices to communicate and exchange information."
            },
            {
                title: "Addressing",
                text: "IP addresses help identify destinations on IP networks."
            },
            {
                title: "Network Services",
                text: "Services such as DNS help devices locate resources."
            },
            {
                title: "Client and Server",
                text: "Clients request resources while servers provide them."
            }
        ]
    },

    "Databases": {
        subtitle: "ORGANIZING AND MANAGING INFORMATION",
        intro: "Applications often need to store large amounts of information. Databases provide organized ways to save, retrieve, update, and manage that information. This category introduces database structures, tables, SQL, primary keys, and database management systems.",
        objectives: [
            "Understand what a database is used for.",
            "Recognize how tables organize information.",
            "Learn the basic purpose of SQL.",
            "Understand why primary keys are important.",
            "Identify common database management systems."
        ],
        concepts: [
            {
                title: "Data Organization",
                text: "Databases arrange information so it can be accessed and managed."
            },
            {
                title: "Tables and Records",
                text: "Relational databases commonly organize information into rows and columns."
            },
            {
                title: "SQL",
                text: "A language used to work with data in relational databases."
            },
            {
                title: "Database Management",
                text: "Database management systems provide tools for storing and working with information."
            }
        ]
    },

    "Cybersecurity": {
        subtitle: "PROTECTING THE DIGITAL WORLD",
        intro: "Cybersecurity focuses on protecting computers, networks, and information from unauthorized access, damage, and disruption. As more activities depend on digital technology, understanding basic security concepts becomes increasingly important. This category introduces encryption, authentication, malware, and firewalls.",
        objectives: [
            "Understand the purpose of cybersecurity.",
            "Explain how encryption protects information.",
            "Understand how authentication verifies identity.",
            "Recognize common types of malware.",
            "Learn the basic purpose of firewalls."
        ],
        concepts: [
            {
                title: "Confidentiality",
                text: "Keeping information accessible only to authorized people."
            },
            {
                title: "Encryption",
                text: "Transforming readable information into protected data."
            },
            {
                title: "Authentication",
                text: "Checking whether a person or system is who it claims to be."
            },
            {
                title: "Protection",
                text: "Security measures help reduce risks to devices, networks, and information."
            }
        ]
    }
};


// ==========================================
// ORIGINAL 30 LEARNING TOPICS
// ==========================================

const topics = [
    {
        name: "What is Computer Science?",
        category: "Computer Science Foundations",
        description: "The study of computers and computational systems.",
        purpose: "Computer science helps us understand how computers process information, solve problems, and perform tasks.",
        example: "Computer science includes programming, algorithms, data, computer systems, and networks."
    },
    {
        name: "Hardware and Software",
        category: "Computer Science Foundations",
        description: "The two main parts of a computer system.",
        purpose: "Hardware refers to physical components. Software refers to programs and instructions that run on a computer.",
        example: "Hardware: CPU, RAM, keyboard.\nSoftware: Windows, browsers, games."
    },
    {
        name: "Algorithms",
        category: "Computer Science Foundations",
        description: "Step-by-step instructions for solving a problem.",
        purpose: "Algorithms help computers perform tasks in an organized and logical way.",
        example: "1. Start\n2. Receive two numbers\n3. Add the numbers\n4. Display the result\n5. End"
    },
    {
        name: "Programming Languages",
        category: "Computer Science Foundations",
        description: "Languages used to write instructions for computers.",
        purpose: "Programming languages allow developers to create software, websites, applications, and games.",
        example: "Python, JavaScript, Java, C, and C++ are examples of programming languages."
    },
    {
        name: "Artificial Intelligence",
        category: "Computer Science Foundations",
        description: "Technology that performs tasks associated with human intelligence.",
        purpose: "AI can help recognize patterns, understand language, make predictions, and generate content.",
        example: "Examples include voice assistants, image recognition, and AI chatbots."
    },

    {
        name: "Binary System",
        category: "Data and Binary",
        description: "A number system that uses only 0 and 1.",
        purpose: "Computers use binary to represent and process digital information.",
        example: "Decimal 0 = Binary 0\nDecimal 1 = Binary 1\nDecimal 2 = Binary 10\nDecimal 3 = Binary 11"
    },
    {
        name: "Bits",
        category: "Data and Binary",
        description: "The smallest basic unit of digital data.",
        purpose: "A bit represents one of two possible values: 0 or 1.",
        example: "1 bit can represent:\n0\nor\n1"
    },
    {
        name: "Bytes",
        category: "Data and Binary",
        description: "A group of eight bits.",
        purpose: "Bytes are commonly used to measure digital information and storage.",
        example: "1 byte = 8 bits\n1 KB is commonly treated as 1,000 bytes in storage measurements."
    },
    {
        name: "ASCII",
        category: "Data and Binary",
        description: "A character encoding standard.",
        purpose: "ASCII represents letters, numbers, and symbols using numeric codes.",
        example: "In ASCII:\nA = 65\nB = 66\na = 97"
    },
    {
        name: "Data Representation",
        category: "Data and Binary",
        description: "How computers represent different kinds of information.",
        purpose: "Computers encode text, images, sound, and video into digital data.",
        example: "Text can be encoded as numbers. Images can be represented using pixels and color values."
    },

    {
        name: "What is an Operating System?",
        category: "Operating Systems",
        description: "Software that manages a computer's hardware and programs.",
        purpose: "An operating system helps applications communicate with hardware and manages system resources.",
        example: "Examples include Windows, Linux, macOS, Android, and iOS."
    },
    {
        name: "Kernel",
        category: "Operating Systems",
        description: "The central part of an operating system.",
        purpose: "The kernel manages important resources such as memory, processors, and devices.",
        example: "When an application needs memory, the operating system kernel helps manage that request."
    },
    {
        name: "File System",
        category: "Operating Systems",
        description: "The way an operating system organizes files and folders.",
        purpose: "File systems help computers store, locate, and manage information.",
        example: "NTFS is commonly used by Windows. ext4 is commonly used by Linux."
    },
    {
        name: "Device Drivers",
        category: "Operating Systems",
        description: "Software that helps an operating system communicate with hardware.",
        purpose: "Drivers allow devices such as printers, graphics cards, and keyboards to work with a computer.",
        example: "A graphics driver helps the operating system communicate with a GPU."
    },
    {
        name: "RAM Management",
        category: "Operating Systems",
        description: "How an operating system manages working memory.",
        purpose: "Memory management helps applications use RAM while avoiding conflicts between programs.",
        example: "When you open a browser, the operating system allocates memory for it."
    },

    {
        name: "Computer Network",
        category: "Computer Networks",
        description: "A group of connected devices that can communicate.",
        purpose: "Networks allow computers and other devices to exchange information and share resources.",
        example: "A home Wi-Fi network can connect phones, laptops, and smart TVs."
    },
    {
        name: "IP Address",
        category: "Computer Networks",
        description: "A numerical address used to identify a device on an IP network.",
        purpose: "IP addresses help route information to the correct network destination.",
        example: "Example IPv4 address:\n192.168.1.10"
    },
    {
        name: "DNS",
        category: "Computer Networks",
        description: "The Domain Name System.",
        purpose: "DNS helps translate domain names into IP addresses so devices can locate internet services.",
        example: "A DNS lookup helps a device find the IP address associated with a website name."
    },
    {
        name: "Router",
        category: "Computer Networks",
        description: "A device that forwards data between networks.",
        purpose: "Routers help devices communicate with other networks, including the internet.",
        example: "A home router connects your local devices to your internet service."
    },
    {
        name: "Server and Client",
        category: "Computer Networks",
        description: "Two roles used in network communication.",
        purpose: "A client requests a service or resource. A server provides that service or resource.",
        example: "Your browser acts as a client when it requests a webpage from a web server."
    },

    {
        name: "What is a Database?",
        category: "Databases",
        description: "An organized collection of information.",
        purpose: "Databases help applications store, organize, find, and update information.",
        example: "A school database might store student names, class schedules, and grades."
    },
    {
        name: "Tables",
        category: "Databases",
        description: "A structure that organizes data into rows and columns.",
        purpose: "Tables make information easier to organize and manage in a relational database.",
        example: "A student table might contain columns for student_id, name, and grade."
    },
    {
        name: "SQL",
        category: "Databases",
        description: "Structured Query Language.",
        purpose: "SQL is used to work with data in relational database systems.",
        example: "SELECT * FROM students;"
    },
    {
        name: "Primary Key",
        category: "Databases",
        description: "A field that uniquely identifies a record in a table.",
        purpose: "Primary keys help distinguish one record from another.",
        example: "A student_id column can uniquely identify each student."
    },
    {
        name: "Database Management System",
        category: "Databases",
        description: "Software used to manage databases.",
        purpose: "A DBMS helps users create, store, retrieve, and manage data.",
        example: "MySQL, PostgreSQL, SQLite, and Microsoft SQL Server are examples."
    },

    {
        name: "Cybersecurity",
        category: "Cybersecurity",
        description: "The practice of protecting systems, networks, and information.",
        purpose: "Cybersecurity helps protect data and devices from unauthorized access, damage, and disruption.",
        example: "Using strong passwords, installing updates, and enabling multi-factor authentication are basic security practices."
    },
    {
        name: "Encryption",
        category: "Cybersecurity",
        description: "The process of transforming readable data into protected data.",
        purpose: "Encryption helps keep information private so that only authorized parties can read it.",
        example: "Messaging applications can use encryption to protect conversations."
    },
    {
        name: "Authentication",
        category: "Cybersecurity",
        description: "The process of checking someone's identity.",
        purpose: "Authentication helps confirm that a person or system is who they claim to be.",
        example: "Signing in with a password and a verification code."
    },
    {
        name: "Malware",
        category: "Cybersecurity",
        description: "Software designed to cause harm or perform unwanted actions.",
        purpose: "Understanding malware helps people recognize digital threats and protect their devices.",
        example: "Viruses, worms, ransomware, and spyware are types of malware."
    },
    {
        name: "Firewall",
        category: "Cybersecurity",
        description: "A security system that monitors and controls network traffic.",
        purpose: "Firewalls help restrict unwanted network connections based on security rules.",
        example: "A computer firewall can block network connections that do not meet its rules."
    }
];


// ==========================================
// HTML ELEMENTS
// ==========================================

const searchInput = document.getElementById("searchInput");
const categoryList = document.getElementById("categoryList");
const categoryDetails = document.getElementById("categoryDetails");
const codeCount = document.getElementById("codeCount");

const catalogSection = document.getElementById("library");
const lessonSection = document.getElementById("lessonSection");
const lessonContent = document.getElementById("lessonContent");
const backButton = document.getElementById("backButton");

const categories = Object.keys(categoryInfo);

let selectedCategory = categories[0];
let currentView = "category";


// ==========================================
// CATEGORY SIDEBAR
// ==========================================

function renderCategoryList() {
    categoryList.innerHTML = "";

    categories.forEach((category, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "category-button";

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        const number = document.createElement("span");
        number.className = "category-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const name = document.createElement("span");
        name.className = "category-button-name";
        name.textContent = category;

        button.append(number, name);

        button.addEventListener("click", () => {
            selectedCategory = category;
            currentView = "category";
            searchInput.value = "";

            renderCategoryList();
            renderCategoryContent();
            updateCount();
        });

        categoryList.appendChild(button);
    });
}


// ==========================================
// TOPIC COUNT
// ==========================================

function updateCount() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredTopics = topics.filter(topic => {
        return (
            topic.name.toLowerCase().includes(searchTerm) ||
            topic.category.toLowerCase().includes(searchTerm) ||
            topic.description.toLowerCase().includes(searchTerm) ||
            topic.purpose.toLowerCase().includes(searchTerm) ||
            topic.example.toLowerCase().includes(searchTerm)
        );
    });

    if (searchTerm !== "") {
        codeCount.textContent =
            `${filteredTopics.length} matching topics found`;
    } else {
        codeCount.textContent =
            `${topics.length} topics across ${categories.length} learning categories`;
    }
}


// ==========================================
// CATEGORY CONTENT
// ==========================================

function renderCategoryContent() {
    const info = categoryInfo[selectedCategory];

    const categoryTopics = topics.filter(
        topic => topic.category === selectedCategory
    );

    categoryDetails.innerHTML = "";

    const intro = document.createElement("div");

    const eyebrow = document.createElement("p");
    eyebrow.className = "content-eyebrow";
    eyebrow.textContent = info.subtitle;

    const title = document.createElement("h1");
    title.className = "content-title";
    title.textContent = selectedCategory;

    const paragraph = document.createElement("p");
    paragraph.className = "content-intro";
    paragraph.textContent = info.intro;

    intro.append(eyebrow, title, paragraph);
    categoryDetails.appendChild(intro);

    addDivider();

    // LEARNING OBJECTIVES

    addSectionTitle("What You'll Learn");

    const objectives = document.createElement("div");
    objectives.className = "objective-list";

    info.objectives.forEach(objective => {
        const item = document.createElement("div");
        item.className = "objective-item";

        const check = document.createElement("span");
        check.className = "objective-check";
        check.textContent = "✓";

        const text = document.createElement("span");
        text.textContent = objective;

        item.append(check, text);
        objectives.appendChild(item);
    });

    categoryDetails.appendChild(objectives);

    addDivider();

    // KEY CONCEPTS

    addSectionTitle("Important Concepts");

    const concepts = document.createElement("div");
    concepts.className = "concept-grid";

    info.concepts.forEach(concept => {
        const card = document.createElement("div");
        card.className = "concept-card";

        const heading = document.createElement("h4");
        heading.textContent = concept.title;

        const description = document.createElement("p");
        description.textContent = concept.text;

        card.append(heading, description);
        concepts.appendChild(card);
    });

    categoryDetails.appendChild(concepts);

    addDivider();

    // TOPIC LIST

    const topicHeading = document.createElement("div");
    topicHeading.className = "topic-heading";

    const topicTitle = document.createElement("h3");
    topicTitle.textContent = "Explore the Topics";

    const topicTotal = document.createElement("span");
    topicTotal.textContent = `${categoryTopics.length} lessons`;

    topicHeading.append(topicTitle, topicTotal);
    categoryDetails.appendChild(topicHeading);

    const topicList = document.createElement("div");
    topicList.className = "topic-list";

    categoryTopics.forEach((topic, index) => {
        topicList.appendChild(createTopicCard(topic, index));
    });

    categoryDetails.appendChild(topicList);
}


// ==========================================
// HELPER FUNCTIONS
// ==========================================

function addDivider() {
    const divider = document.createElement("hr");
    divider.className = "content-divider";
    categoryDetails.appendChild(divider);
}

function addSectionTitle(text) {
    const heading = document.createElement("h3");
    heading.className = "content-section-title";
    heading.textContent = text;
    categoryDetails.appendChild(heading);
}

function createTopicCard(topic, index) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "topic-card";

    const number = document.createElement("span");
    number.className = "topic-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const information = document.createElement("span");
    information.className = "topic-information";

    const name = document.createElement("span");
    name.className = "topic-name";
    name.textContent = topic.name;

    const description = document.createElement("span");
    description.className = "topic-description";
    description.textContent = topic.description;

    const arrow = document.createElement("span");
    arrow.className = "topic-arrow";
    arrow.textContent = "→";

    information.append(name, description);
    button.append(number, information, arrow);

    button.addEventListener("click", () => {
        openTopic(topic);
    });

    return button;
}


// ==========================================
// SEARCH
// ==========================================

function renderSearchResults() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    categoryDetails.innerHTML = "";

    const filteredTopics = topics.filter(topic => {
        return (
            topic.name.toLowerCase().includes(searchTerm) ||
            topic.category.toLowerCase().includes(searchTerm) ||
            topic.description.toLowerCase().includes(searchTerm) ||
            topic.purpose.toLowerCase().includes(searchTerm) ||
            topic.example.toLowerCase().includes(searchTerm)
        );
    });

    const heading = document.createElement("div");
    heading.className = "search-results-heading";

    const title = document.createElement("h2");
    title.textContent = "Search Results";

    const description = document.createElement("p");
    description.textContent =
        `${filteredTopics.length} topics match "${searchInput.value}"`;

    heading.append(title, description);
    categoryDetails.appendChild(heading);

    if (filteredTopics.length === 0) {
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent =
            "No matching topics found. Try another search.";

        categoryDetails.appendChild(message);
        return;
    }

    categories.forEach(category => {
        const matchingTopics = filteredTopics.filter(
            topic => topic.category === category
        );

        if (matchingTopics.length === 0) return;

        const categoryHeading = document.createElement("p");
        categoryHeading.className = "result-category";
        categoryHeading.textContent = category.toUpperCase();

        categoryDetails.appendChild(categoryHeading);

        const list = document.createElement("div");
        list.className = "topic-list";

        matchingTopics.forEach(topic => {
            const originalIndex = topics
                .filter(item => item.category === category)
                .indexOf(topic);

            list.appendChild(createTopicCard(topic, originalIndex));
        });

        categoryDetails.appendChild(list);
    });
}


// ==========================================
// OPEN INDIVIDUAL TOPIC
// ==========================================

function openTopic(topic) {
    currentView = "lesson";

    catalogSection.classList.add("hidden");
    lessonSection.classList.remove("hidden");

    lessonContent.innerHTML = `
        <p class="lesson-category"></p>
        <h1 class="lesson-title"></h1>
        <p class="lesson-description"></p>

        <div class="lesson-block">
            <h3>What is it used for?</h3>
            <p class="lesson-purpose"></p>
        </div>

        <div class="lesson-block">
            <h3>Example</h3>
            <pre><code class="lesson-example"></code></pre>
        </div>
    `;

    lessonContent.querySelector(".lesson-category").textContent =
        topic.category;

    lessonContent.querySelector(".lesson-title").textContent =
        topic.name;

    lessonContent.querySelector(".lesson-description").textContent =
        topic.description;

    lessonContent.querySelector(".lesson-purpose").textContent =
        topic.purpose;

    lessonContent.querySelector(".lesson-example").textContent =
        topic.example;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// RETURN TO LIBRARY
// ==========================================

function returnToLibrary() {
    lessonSection.classList.add("hidden");
    catalogSection.classList.remove("hidden");

    currentView = "category";

    renderCategoryList();

    if (searchInput.value.trim() !== "") {
        renderSearchResults();
    } else {
        renderCategoryContent();
    }

    updateCount();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// EVENT LISTENERS
// ==========================================

searchInput.addEventListener("input", () => {
    currentView = "search";
    updateCount();

    if (searchInput.value.trim() === "") {
        renderCategoryContent();
    } else {
        renderSearchResults();
    }
});

backButton.addEventListener("click", returnToLibrary);


// ==========================================
// START ACADEMY
// ==========================================

renderCategoryList();
renderCategoryContent();
updateCount();

console.log("Xulous Computer Science Academy is ready!");