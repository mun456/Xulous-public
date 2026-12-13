
const codes = [
    // BASIC COMMANDS
    {
        name: "print()",
        category: "Basic Commands",
        code: "print()",
        description: "Displays information on the screen.",
        purpose: "Used to show text, numbers, and other information.",
        example: 'print("Hello, World!")'
    },
    {
        name: "input()",
        category: "Basic Commands",
        code: "input()",
        description: "Receives information from the user.",
        purpose: "Used when a program needs the user to type something.",
        example: 'name = input("Enter your name: ")\nprint(name)'
    },
    {
        name: "# Comment",
        category: "Basic Commands",
        code: "#",
        description: "Adds a note inside your code.",
        purpose: "Used to explain code. Python ignores comments when running a program.",
        example: "# This is a comment\nprint('Hello!')"
    },
    {
        name: "type()",
        category: "Basic Commands",
        code: "type()",
        description: "Checks the data type of a value.",
        purpose: "Used to identify whether a value is text, a number, or another data type.",
        example: 'print(type("Hello"))\nprint(type(25))'
    },
    {
        name: "len()",
        category: "Basic Commands",
        code: "len()",
        description: "Counts the number of items in an object.",
        purpose: "Used to count characters in text or items in a collection.",
        example: 'name = "Python"\nprint(len(name))'
    },

    // DATA TYPES
    {
        name: "str()",
        category: "Data Types",
        code: "str()",
        description: "Converts a value into text.",
        purpose: "Used when a value needs to become a string.",
        example: 'age = 16\ntext = str(age)\nprint(text)'
    },
    {
        name: "int()",
        category: "Data Types",
        code: "int()",
        description: "Converts a value into a whole number when possible.",
        purpose: "Used to convert numeric text or another value into an integer.",
        example: 'number = int("25")\nprint(number)'
    },
    {
        name: "float()",
        category: "Data Types",
        code: "float()",
        description: "Converts a value into a decimal number when possible.",
        purpose: "Used when working with numbers that have decimal points.",
        example: 'price = float("19.99")\nprint(price)'
    },
    {
        name: "bool()",
        category: "Data Types",
        code: "bool()",
        description: "Converts a value into True or False.",
        purpose: "Used to check the truth value of something.",
        example: 'print(bool(1))\nprint(bool(0))'
    },
    {
        name: "None",
        category: "Data Types",
        code: "None",
        description: "Represents the absence of a value.",
        purpose: "Used when a variable or result has no value assigned.",
        example: 'result = None\nprint(result)'
    },

    // CONDITIONS
    {
        name: "if",
        category: "Conditions",
        code: "if",
        description: "Runs code when a condition is true.",
        purpose: "Used to make decisions in a program.",
        example: 'age = 18\nif age >= 18:\n    print("Adult")'
    },
    {
        name: "elif",
        category: "Conditions",
        code: "elif",
        description: "Checks another condition if the previous one was false.",
        purpose: "Used to add more choices to an if statement.",
        example: 'score = 85\nif score >= 90:\n    print("Excellent")\nelif score >= 75:\n    print("Passed")'
    },
    {
        name: "else",
        category: "Conditions",
        code: "else",
        description: "Runs code when the previous conditions are false.",
        purpose: "Used as the final alternative in a conditional statement.",
        example: 'age = 15\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")'
    },
    {
        name: "and",
        category: "Conditions",
        code: "and",
        description: "Requires both conditions to be true.",
        purpose: "Used to combine two or more conditions.",
        example: 'age = 20\nif age >= 18 and age <= 30:\n    print("Allowed")'
    },
    {
        name: "or",
        category: "Conditions",
        code: "or",
        description: "Requires at least one condition to be true.",
        purpose: "Used when either of multiple conditions can be true.",
        example: 'day = "Saturday"\nif day == "Saturday" or day == "Sunday":\n    print("Weekend")'
    },
    {
        name: "not",
        category: "Conditions",
        code: "not",
        description: "Reverses a Boolean condition.",
        purpose: "Used to check when something is not true.",
        example: 'is_raining = False\nif not is_raining:\n    print("Go outside")'
    },

    // OPERATORS
    {
        name: "==",
        category: "Operators",
        code: "==",
        description: "Checks if two values are equal.",
        purpose: "Used to compare two values.",
        example: 'print(5 == 5)\n# True'
    },
    {
        name: "!=",
        category: "Operators",
        code: "!=",
        description: "Checks if two values are not equal.",
        purpose: "Used to compare values that should be different.",
        example: 'print(5 != 3)\n# True'
    },
    {
        name: "> and <",
        category: "Operators",
        code: ">  <",
        description: "Checks if one value is greater or smaller than another.",
        purpose: "Used to compare the size of two numbers.",
        example: 'print(10 > 5)\nprint(3 < 8)'
    },
    {
        name: ">= and <=",
        category: "Operators",
        code: ">=  <=",
        description: "Checks if a value is greater/less than or equal to another.",
        purpose: "Used when equality is also accepted in a comparison.",
        example: 'print(10 >= 10)\nprint(5 <= 8)'
    },

    // LOOPS
    {
        name: "for",
        category: "Loops",
        code: "for",
        description: "Repeats code for each item in a sequence.",
        purpose: "Used to repeat an action a known number of times or across items.",
        example: 'for number in [1, 2, 3]:\n    print(number)'
    },
    {
        name: "while",
        category: "Loops",
        code: "while",
        description: "Repeats code while a condition is true.",
        purpose: "Used when repetition depends on a condition.",
        example: 'count = 1\nwhile count <= 3:\n    print(count)\n    count += 1'
    },
    {
        name: "break",
        category: "Loops",
        code: "break",
        description: "Stops a loop immediately.",
        purpose: "Used to exit a loop before it normally finishes.",
        example: 'for number in range(5):\n    if number == 3:\n        break\n    print(number)'
    },
    {
        name: "continue",
        category: "Loops",
        code: "continue",
        description: "Skips the current loop cycle.",
        purpose: "Used to skip one repetition and move to the next.",
        example: 'for number in range(5):\n    if number == 2:\n        continue\n    print(number)'
    },
    {
        name: "range()",
        category: "Loops",
        code: "range()",
        description: "Creates a sequence of numbers.",
        purpose: "Often used with for loops to repeat code a certain number of times.",
        example: 'for number in range(5):\n    print(number)'
    },
    {
        name: "enumerate()",
        category: "Loops",
        code: "enumerate()",
        description: "Provides an item and its position in a sequence.",
        purpose: "Used when a loop needs both the index and the item.",
        example: 'fruits = ["apple", "banana"]\nfor index, fruit in enumerate(fruits):\n    print(index, fruit)'
    },

    // VARIABLES
    {
        name: "Variables",
        category: "Variables",
        code: "=",
        description: "Stores a value under a name.",
        purpose: "Used to save information so it can be reused in a program.",
        example: 'name = "Alex"\nage = 16\nprint(name, age)'
    },

    // COLLECTIONS
    {
        name: "list",
        category: "Collections",
        code: "[]",
        description: "Stores multiple items in one variable.",
        purpose: "Used to keep an ordered collection that can be changed.",
        example: 'fruits = ["apple", "banana", "mango"]\nprint(fruits)'
    },
    {
        name: "tuple",
        category: "Collections",
        code: "()",
        description: "Stores multiple items in an ordered collection.",
        purpose: "Used for collections that should not be changed after creation.",
        example: 'colors = ("red", "blue", "green")\nprint(colors)'
    },
    {
        name: "dict",
        category: "Collections",
        code: "{}",
        description: "Stores information as key-value pairs.",
        purpose: "Used to connect labels (keys) with their values.",
        example: 'person = {"name": "Alex", "age": 16}\nprint(person["name"])'
    },
    {
        name: "set",
        category: "Collections",
        code: "set()",
        description: "Stores unique items without duplicates.",
        purpose: "Used when duplicate values should be removed.",
        example: 'numbers = {1, 2, 2, 3}\nprint(numbers)'
    },
    {
        name: "append()",
        category: "Collections",
        code: ".append()",
        description: "Adds an item to the end of a list.",
        purpose: "Used to add new information to an existing list.",
        example: 'fruits = ["apple", "banana"]\nfruits.append("mango")\nprint(fruits)'
    },
    {
        name: "pop()",
        category: "Collections",
        code: ".pop()",
        description: "Removes and returns an item from a list.",
        purpose: "Used to remove an item, usually the last one if no index is given.",
        example: 'fruits = ["apple", "banana", "mango"]\nfruits.pop()\nprint(fruits)'
    },

    // FUNCTIONS
    {
        name: "def",
        category: "Functions",
        code: "def",
        description: "Creates a function.",
        purpose: "Used to create reusable blocks of code.",
        example: 'def greet():\n    print("Hello!")\n\ngreet()'
    },
    {
        name: "return",
        category: "Functions",
        code: "return",
        description: "Sends a result back from a function.",
        purpose: "Used when a function needs to give a value back.",
        example: 'def add(a, b):\n    return a + b\n\nprint(add(3, 4))'
    },
    {
        name: "lambda",
        category: "Functions",
        code: "lambda",
        description: "Creates a small anonymous function.",
        purpose: "Used for short functions that can be written in one expression.",
        example: 'double = lambda number: number * 2\nprint(double(5))'
    },

    // MODULES
    {
        name: "import",
        category: "Modules",
        code: "import",
        description: "Brings a module into your program.",
        purpose: "Used to access tools and features from another Python module.",
        example: 'import math\nprint(math.sqrt(25))'
    },
    {
        name: "from",
        category: "Modules",
        code: "from",
        description: "Imports a specific part of a module.",
        purpose: "Used when you only need a particular function or value from a module.",
        example: 'from math import sqrt\nprint(sqrt(25))'
    },

    // ERROR HANDLING
    {
        name: "try",
        category: "Error Handling",
        code: "try",
        description: "Marks code that may cause an error.",
        purpose: "Used to handle errors without immediately stopping the program.",
        example: 'try:\n    number = int("hello")\nexcept ValueError:\n    print("That is not a number.")'
    },
    {
        name: "except",
        category: "Error Handling",
        code: "except",
        description: "Runs when a matching error happens in a try block.",
        purpose: "Used to decide what the program should do when an error occurs.",
        example: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero.")'
    },
    {
        name: "finally",
        category: "Error Handling",
        code: "finally",
        description: "Runs after the try and except sections.",
        purpose: "Used for code that should run whether an error happened or not.",
        example: 'try:\n    print("Working")\nfinally:\n    print("Finished")'
    }
];

const searchInput = document.getElementById("searchInput");
const codeGrid = document.getElementById("codeGrid");
const categoryList = document.getElementById("categoryList");
const codeCount = document.getElementById("codeCount");
const catalogTitle = document.getElementById("catalogTitle");
const catalogSection = document.getElementById("library");
const lessonSection = document.getElementById("lessonSection");
const lessonContent = document.getElementById("lessonContent");
const backButton = document.getElementById("backButton");

let expandedCategories = new Set(["Basic Commands"]);

function renderCategories() {
    renderCodes();
}

function renderCodes() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredCodes = codes.filter(item => {
        return (
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm) ||
            item.code.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.purpose.toLowerCase().includes(searchTerm)
        );
    });

    const categories = [...new Set(codes.map(item => item.category))];

    categoryList.innerHTML = "";
    codeGrid.innerHTML = "";

    codeCount.textContent =
        `${filteredCodes.length} Python commands and concepts`;

    categories.forEach(category => {
        const categoryCodes = filteredCodes.filter(
            item => item.category === category
        );

        if (categoryCodes.length === 0) return;

        const group = document.createElement("div");
        group.className = "category-group";

        const isOpen =
            searchTerm !== "" || expandedCategories.has(category);

        if (isOpen) group.classList.add("open");

        const heading = document.createElement("button");
        heading.className = "category-toggle";
        heading.type = "button";

        const categoryName = document.createElement("span");
        categoryName.textContent = category.toUpperCase();

        const rightSide = document.createElement("span");
        rightSide.className = "category-right";

        const count = document.createElement("span");
        count.className = "category-count";
        count.textContent = categoryCodes.length;

        const chevron = document.createElement("span");
        chevron.className = "category-chevron";
        chevron.textContent = isOpen ? "−" : "+";

        rightSide.append(count, chevron);
        heading.append(categoryName, rightSide);

        heading.addEventListener("click", () => {
            if (expandedCategories.has(category)) {
                expandedCategories.delete(category);
            } else {
                expandedCategories.add(category);
            }
            renderCodes();
        });

        const commandList = document.createElement("div");
        commandList.className = "command-list";

        if (!isOpen) {
            commandList.style.display = "none";
        }

        categoryCodes.forEach(item => {
            const command = document.createElement("button");
            command.className = "command-row";
            command.type = "button";

            const name = document.createElement("span");
            name.className = "command-name";
            name.textContent = item.name;

            const description = document.createElement("span");
            description.className = "command-description";
            description.textContent = item.description;

            const arrow = document.createElement("span");
            arrow.className = "command-arrow";
            arrow.textContent = "→";

            command.append(name, description, arrow);

            command.addEventListener("click", () => {
                openLesson(item);
            });

            commandList.appendChild(command);
        });

        group.append(heading, commandList);
        codeGrid.appendChild(group);
    });

    if (filteredCodes.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "no-results";
        emptyMessage.textContent = "No matching codes found.";
        codeGrid.appendChild(emptyMessage);
    }
}

function openLesson(item) {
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
            <h3>Code Example</h3>
            <pre><code class="lesson-example"></code></pre>
        </div>
    `;

    lessonContent.querySelector(".lesson-category").textContent =
        item.category;

    lessonContent.querySelector(".lesson-title").textContent =
        item.name;

    lessonContent.querySelector(".lesson-description").textContent =
        item.description;

    lessonContent.querySelector(".lesson-purpose").textContent =
        item.purpose;

    lessonContent.querySelector(".lesson-example").textContent =
        item.example;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToLibrary() {
    lessonSection.classList.add("hidden");
    catalogSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

searchInput.addEventListener("input", renderCodes);
backButton.addEventListener("click", returnToLibrary);

renderCategories();

console.log("Xulous Coding Academy is ready!");
