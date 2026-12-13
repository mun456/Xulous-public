
const components = [
    {
        id: "cpu",
        name: "CPU",
        category: "Processing",
        image: "images/cpu.jpg",
        keywords: ["processor", "central processing unit"],
        description: "The CPU is the main processor that executes instructions and performs calculations.",
        purpose: "It processes instructions, performs calculations, and coordinates many operations inside a computer.",
        howItWorks: "The CPU repeatedly performs a cycle: it fetches an instruction from memory, decodes what the instruction means, and executes it. This is commonly called the fetch-decode-execute cycle.",
        features: [
            "Cores: Individual processing units inside the CPU.",
            "Clock speed: The rate at which the CPU operates, commonly measured in GHz.",
            "Cache: Small, fast memory that keeps frequently needed data close to the processor."
        ],
        example: "When you open a browser, the CPU processes the instructions needed to run it.",
        problems: [
            "Overheating can cause the CPU to slow down.",
            "Insufficient cooling can lead to unexpected shutdowns.",
            "A damaged or incompatible CPU may prevent a computer from starting."
        ]
    },
    {
        id: "motherboard",
        name: "Motherboard",
        category: "Main Components",
        image: "images/motherboard.jpg",
        keywords: ["mainboard", "system board"],
        description: "The motherboard is the main circuit board that connects the computer's components.",
        purpose: "It provides connections that allow the CPU, RAM, storage, and other devices to communicate.",
        howItWorks: "Electrical pathways, connectors, and communication circuits allow information and power to travel between connected components.",
        features: [
            "CPU socket: Holds the processor.",
            "RAM slots: Hold memory modules.",
            "Expansion slots: Allow additional cards to be installed.",
            "Storage connectors: Connect compatible storage devices."
        ],
        example: "When the CPU needs information from RAM, the motherboard provides the connections needed for communication.",
        problems: [
            "Damaged connectors can prevent devices from working.",
            "Physical damage can interrupt electrical connections.",
            "A motherboard may fail to start because of a power or component compatibility issue."
        ]
    },
    {
        id: "ram",
        name: "RAM",
        category: "Memory",
        image: "images/ram.jpg",
        keywords: ["random access memory", "memory module"],
        description: "RAM is temporary memory used by programs and the operating system.",
        purpose: "It holds information that the computer is actively using so the processor can access it quickly.",
        howItWorks: "RAM stores data in electronic memory cells. It is volatile memory, meaning its contents are normally lost when power is removed.",
        features: [
            "Capacity: The amount of data RAM can hold.",
            "Speed: How quickly the memory can transfer data.",
            "Memory generation: Examples include DDR4 and DDR5.",
            "DIMM and SO-DIMM: Common desktop and laptop memory module formats."
        ],
        example: "When you open a browser, its active data is loaded into RAM.",
        problems: [
            "Faulty RAM can cause crashes or unexpected restarts.",
            "Incompatible memory may prevent a computer from starting.",
            "Too little RAM can make multitasking slower."
        ]
    },
    {
        id: "rom",
        name: "ROM",
        category: "Memory",
        image: "images/rom.jpg",
        keywords: ["read only memory", "firmware memory"],
        description: "ROM is non-volatile memory that retains stored information without electrical power.",
        purpose: "It stores information such as firmware that helps electronic devices operate.",
        howItWorks: "ROM retains its contents when a device is turned off. Modern firmware storage often uses rewritable flash memory rather than traditional read-only chips.",
        features: [
            "Non-volatile: Retains information without power.",
            "Firmware storage: Can contain instructions needed by a device.",
            "Different technologies: Include traditional ROM and rewritable flash memory."
        ],
        example: "A computer uses firmware stored in non-volatile memory to initialize hardware during startup.",
        problems: [
            "Corrupted firmware can prevent a device from starting correctly.",
            "An interrupted firmware update can cause startup problems.",
            "A damaged memory chip may make stored instructions unavailable."
        ]
    },
    {
        id: "cmos",
        name: "CMOS Battery",
        category: "Power",
        image: "images/cmos-battery.jpg",
        keywords: ["rtc battery", "motherboard battery", "coin cell"],
        description: "A small coin-cell battery commonly found on desktop motherboards.",
        purpose: "It helps maintain the real-time clock and certain firmware settings when the computer is unplugged.",
        howItWorks: "The battery supplies a small amount of power to the real-time clock and associated circuitry while normal system power is disconnected.",
        features: [
            "Usually shaped like a small coin.",
            "Often uses a CR2032 battery in desktop computers.",
            "Helps preserve clock information when the computer is unplugged."
        ],
        example: "A depleted CMOS battery can cause the computer's clock to reset.",
        problems: [
            "The system clock may repeatedly reset.",
            "Some firmware settings may return to their defaults.",
            "A computer may display a low-battery warning."
        ]
    },
    {
        id: "capacitor",
        name: "Capacitor",
        category: "Electronic Components",
        image: "images/capacitor.jpg",
        keywords: ["capacitors", "electrical capacitor"],
        description: "A capacitor is an electronic component that stores energy in an electric field.",
        purpose: "It helps smooth voltage changes, filter signals, and temporarily store electrical energy.",
        howItWorks: "A capacitor has two conductive surfaces separated by an insulating material called a dielectric. Electrical charge builds up on the surfaces.",
        features: [
            "Capacitance: The amount of charge stored per unit of voltage.",
            "Dielectric: The insulating material between conductive surfaces.",
            "Polarity: Some capacitors must be connected in the correct direction."
        ],
        example: "Capacitors help stabilize the power supplied to components on a motherboard.",
        problems: [
            "A damaged capacitor may cause unstable operation.",
            "Some capacitors can lose their ability to hold their rated capacitance.",
            "Incorrect polarity can damage certain capacitor types."
        ]
    },
    {
        id: "resistor",
        name: "Resistor",
        category: "Electronic Components",
        image: "images/resistor.jpg",
        keywords: ["resistors", "resistance"],
        description: "A resistor is a component that limits or controls the flow of electric current.",
        purpose: "It helps control current and create specific voltage levels in electronic circuits.",
        howItWorks: "It provides electrical resistance. According to Ohm's law, the relationship between voltage, current, and resistance is V = I × R.",
        features: [
            "Resistance: Measured in ohms (Ω).",
            "Tolerance: Indicates how much the actual resistance may differ from its rated value.",
            "Power rating: Indicates how much electrical power it can safely dissipate."
        ],
        example: "A resistor can protect an LED by limiting the current flowing through it.",
        problems: [
            "A resistor can become damaged by excessive power.",
            "Its resistance may change if it is damaged.",
            "An incorrect resistance value can affect circuit operation."
        ]
    },
    {
        id: "diode",
        name: "Diode",
        category: "Electronic Components",
        image: "images/diode.jpg",
        keywords: ["diodes", "rectifier"],
        description: "A diode is a semiconductor component that allows current to flow mainly in one direction.",
        purpose: "It controls current direction and is used in rectification and circuit protection.",
        howItWorks: "A typical semiconductor diode has a PN junction. It conducts readily when forward-biased and blocks most current when reverse-biased, within its rated limits.",
        features: [
            "Anode: The positive-side terminal during forward operation.",
            "Cathode: The other terminal, often marked with a band on ordinary diodes.",
            "Forward voltage: The voltage drop when conducting."
        ],
        example: "Diodes are used in power supply circuits to convert alternating current into direct current.",
        problems: [
            "A shorted diode can cause circuit malfunction.",
            "An open diode may interrupt current flow.",
            "Incorrect orientation can stop a circuit from working."
        ]
    },
    {
        id: "transistor",
        name: "Transistor",
        category: "Electronic Components",
        image: "images/transistor.jpg",
        keywords: ["transistors", "switching component"],
        description: "A transistor is a semiconductor device used to control electrical signals.",
        purpose: "It can work as an electronic switch or amplifier.",
        howItWorks: "A control signal changes how much current can flow through the transistor. Different transistor types use different control mechanisms.",
        features: [
            "BJT: A bipolar junction transistor controlled by current.",
            "MOSFET: A field-effect transistor controlled mainly by voltage.",
            "Terminals: Common examples include base, collector, emitter, gate, source, and drain."
        ],
        example: "Processors contain billions of tiny transistors that work together to process information.",
        problems: [
            "Excessive heat can damage a transistor.",
            "A failed transistor can interrupt a circuit.",
            "Incorrect electrical ratings can cause component failure."
        ]
    },
    {
        id: "gpu",
        name: "GPU",
        category: "Processing",
        image: "images/gpu.jpg",
        keywords: ["graphics card", "graphics processing unit", "video card"],
        description: "A GPU is a processor designed to handle graphics and many parallel calculations.",
        purpose: "It helps produce images, videos, animations, and other visual output.",
        howItWorks: "A GPU contains many processing units that can perform numerous calculations at the same time. This makes it useful for graphics and other parallel workloads.",
        features: [
            "GPU chip: Performs graphics and parallel computations.",
            "VRAM: Dedicated memory used by many graphics cards.",
            "Cooling system: Helps remove heat.",
            "Display outputs: Connect monitors to the graphics card."
        ],
        example: "A GPU helps render the graphics in a computer game.",
        problems: [
            "Overheating can cause performance problems.",
            "Driver problems can affect graphics output.",
            "A faulty GPU may cause visual glitches or crashes."
        ]
    },
    {
        id: "ssd",
        name: "SSD",
        category: "Storage",
        image: "images/ssd.jpg",
        keywords: ["solid state drive", "solid state storage"],
        description: "An SSD is a storage device that uses flash memory to store data.",
        purpose: "It keeps files, programs, and the operating system even when power is off.",
        howItWorks: "It stores data in flash memory cells and uses a controller to manage reading, writing, and organizing information.",
        features: [
            "Flash memory: Stores information without moving mechanical parts.",
            "Controller: Manages data storage and retrieval.",
            "Form factors: Include 2.5-inch SATA and M.2 drives.",
            "Interfaces: Include SATA and NVMe over PCIe."
        ],
        example: "Your computer can use an SSD to store Windows, applications, and personal files.",
        problems: [
            "An SSD can eventually wear out after extensive writing.",
            "A failing drive may cause missing files or startup problems.",
            "An incompatible connection or interface can prevent detection."
        ]
    },
    {
        id: "hdd",
        name: "HDD",
        category: "Storage",
        image: "images/hdd.jpg",
        keywords: ["hard disk drive", "hard drive"],
        description: "An HDD is a storage device that uses magnetic disks to store information.",
        purpose: "It stores files, programs, and operating systems even when power is off.",
        howItWorks: "Magnetic platters spin inside the drive while read/write heads access information stored on their surfaces.",
        features: [
            "Platters: Circular disks that store magnetic information.",
            "Read/write heads: Access information on the platters.",
            "Spindle motor: Rotates the platters.",
            "Controller board: Manages drive operations."
        ],
        example: "A desktop computer may use an HDD to store large collections of files.",
        problems: [
            "Mechanical wear can eventually cause drive failure.",
            "Physical shocks can damage a working drive.",
            "A failing drive may make unusual noises or become difficult to access."
        ]
    },
    {
        id: "psu",
        name: "Power Supply Unit",
        category: "Power",
        image: "images/psu.jpg",
        keywords: ["psu", "power supply"],
        description: "The PSU supplies electrical power to a desktop computer.",
        purpose: "It converts electricity from a wall outlet into the DC voltages used by computer components.",
        howItWorks: "Its internal electronic circuits convert and regulate incoming power before distributing it to the motherboard, storage, and other components.",
        features: [
            "Wattage: Describes its rated power output.",
            "Cables: Deliver power to different components.",
            "Cooling fan: Helps remove heat in many PSU designs.",
            "Efficiency rating: Describes how efficiently it converts electrical power."
        ],
        example: "The PSU supplies power to the motherboard, storage drives, and graphics card.",
        problems: [
            "A failing PSU can cause unexpected shutdowns.",
            "Insufficient power capacity can cause instability.",
            "A damaged PSU may prevent the computer from starting."
        ]
    },
    {
        id: "inductor",
        name: "Inductor",
        category: "Electronic Components",
        image: "images/inductor.jpg",
        keywords: ["inductors", "coil", "choke"],
        description: "An inductor is an electronic component that stores energy in a magnetic field.",
        purpose: "It helps regulate current and filter electrical signals.",
        howItWorks: "Current passing through its coil creates a magnetic field. When current changes, the changing magnetic field produces an opposing induced voltage.",
        features: [
            "Coil: Conductive wire wound into loops.",
            "Inductance: The ability to oppose changes in current.",
            "Core: Some inductors use magnetic materials to increase inductance."
        ],
        example: "Inductors are used in voltage regulation circuits on motherboards.",
        problems: [
            "Excessive current can overheat an inductor.",
            "A damaged winding can interrupt circuit operation.",
            "An unsuitable inductor can affect power regulation."
        ]
    }
];

const searchInput = document.getElementById("searchInput");
const componentGrid = document.getElementById("componentGrid");
const categoryList = document.getElementById("categoryList");
const catalogTitle = document.getElementById("catalogTitle");
const componentCount = document.getElementById("componentCount");

const catalogSection = document.getElementById("catalogSection");
const lessonSection = document.getElementById("lessonSection");
const lessonContent = document.getElementById("lessonContent");
const backButton = document.getElementById("backButton");

let selectedCategory = "All";

const categories = [
    "All",
    ...new Set(components.map(component => component.category))
];

function renderCategories() {
    categoryList.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.className = "category-button";
        button.textContent = category;

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedCategory = category;
            renderCategories();
            renderComponents();
        });

        categoryList.appendChild(button);
    });
}

function renderComponents() {
    const query = searchInput.value.toLowerCase().trim();

    const filteredComponents = components.filter(component => {
        const searchableText = [
            component.name,
            component.category,
            component.description,
            ...component.keywords
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(query);

        const matchesCategory =
            selectedCategory === "All" ||
            component.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    componentGrid.innerHTML = "";

    catalogTitle.textContent =
        selectedCategory === "All"
            ? "All Components"
            : selectedCategory;

    componentCount.textContent =
        `${filteredComponents.length} component(s) found`;

    if (filteredComponents.length === 0) {
        componentGrid.innerHTML =
            '<p class="no-results">No components found. Try another search.</p>';
        return;
    }

    filteredComponents.forEach(component => {
        const card = document.createElement("article");

        card.className = "component-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Learn about ${component.name}`);

        card.innerHTML = `
            <img
                src="${component.image}"
                alt="${component.name}"
                loading="lazy"
            >
            <div class="card-info">
                <span class="card-category">${component.category}</span>
                <h3>${component.name}</h3>
                <p>${component.description}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            openLesson(component.id);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLesson(component.id);
            }
        });

        componentGrid.appendChild(card);
    });
}

function createList(items) {
    return `
        <ul class="lesson-list">
            ${items.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;
}

function openLesson(id) {
    const component = components.find(item => item.id === id);

    if (!component) return;

    catalogSection.classList.add("hidden");
    lessonSection.classList.remove("hidden");

    lessonContent.innerHTML = `
        <p class="lesson-category">${component.category}</p>

        <h1>${component.name}</h1>

        <img
            class="lesson-image"
            src="${component.image}"
            alt="${component.name}"
        >

        <section class="lesson-block">
            <h2>What is it?</h2>
            <p>${component.description}</p>
        </section>

        <section class="lesson-block">
            <h2>What is it used for?</h2>
            <p>${component.purpose}</p>
        </section>

        <section class="lesson-block">
            <h2>How does it work?</h2>
            <p>${component.howItWorks}</p>
        </section>

        <section class="lesson-block">
            <h2>Key parts and features</h2>
            ${createList(component.features)}
        </section>

        <section class="lesson-block">
            <h2>Real-world example</h2>
            <p>${component.example}</p>
        </section>

        <section class="lesson-block">
            <h2>Common problems</h2>
            ${createList(component.problems)}
        </section>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToCatalog() {
    lessonSection.classList.add("hidden");
    catalogSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

searchInput.addEventListener("input", renderComponents);
backButton.addEventListener("click", returnToCatalog);

renderCategories();
renderComponents();

console.log("Xulous Hardware Academy is ready!");
