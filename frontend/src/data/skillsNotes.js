export const skillsNotes = [

  {
    id: "c",
    title: "C",
    category: "Languages",
    content: `
# C Programming

## 1. Introduction
- **History:** Developed by Dennis Ritchie at Bell Labs in 1972.
- **Features:** Procedural, fast, portable, low-level access.
- **Structure:** \`#include\`, \`int main()\`, \`return 0;\`.
- **Compilation:** Source code -> Preprocessor -> Compiler -> Assembler -> Linker -> Executable.

## 2. Basics
- **Keywords:** 32 standard keywords (e.g., \`int\`, \`return\`, \`if\`).
- **Variables:** \`int age = 25;\`
- **Data Types:** \`int\` (4 bytes), \`char\` (1 byte), \`float\` (4 bytes), \`double\` (8 bytes).
- **Constants:** Defined using \`const\` keyword or \`#define\`.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Increment/Decrement:** \`x++\`, \`--y\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\`

## 4. Input/Output
- **printf:** Outputs formatted data to stdout. \`printf("Age: %d", age);\`
- **scanf:** Reads formatted data from stdin. \`scanf("%d", &age);\`
- **Format Specifiers:** \`%d\` (int), \`%f\` (float), \`%c\` (char), \`%s\` (string), \`%p\` (pointer).

## 5. Control Statements
- **If-Else:** \`if (x > 0) { ... } else { ... }\`
- **Switch:** \`switch (var) { case 1: ... break; default: ... }\`
- **Loops:** \`for (int i = 0; i < 10; i++)\`, \`while (condition)\`
- **Jump:** \`break\` (exit loop), \`continue\` (skip iteration), \`goto\` (jump to label).

## 6. Functions
- **Declaration:** \`int add(int a, int b);\`
- **Call by Value:** A copy of the actual parameter's value is passed in.
- **Call by Reference:** Passing pointers to allow modification of original variables.
- **Recursion:** \`int factorial(int n) { if (n==0) return 1; else return n * factorial(n-1); }\`

## 7. Arrays
- **1D Array:** \`int arr[5] = {1, 2, 3, 4, 5};\`
- **2D Array:** \`int matrix[2][3] = {{1,2,3}, {4,5,6}};\`

## 8. Strings
- In C, strings are null-terminated character arrays.
- \`char str[] = "Hello";\` (Ends with \`\0\`).
- **Functions:** \`<string.h>\` provides \`strlen()\`, \`strcpy()\`, \`strcmp()\`, \`strcat()\`.

## 9. Pointers
- **Basics:** A pointer stores the memory address of another variable.
- \`int x = 10; int *p = &x;\`
- **Dereferencing:** \`*p = 20;\` (Modifies \`x\`).
- **Pointer Arithmetic:** \`p++\` moves to the next memory block based on data type size.
- **Function Pointers:** \`void (*funcPtr)(int) = &myFunction;\`

## 10. Structures & Unions
- **Struct:** Groups different data types. Memory allocated is sum of all members.
  \`\`\`c
  struct Student { int id; char name[20]; };
  \`\`\`
- **Union:** Groups different data types, but shares the same memory location. Size is equal to the largest member.

## 11. File Handling
- **Operations:** \`fopen()\`, \`fclose()\`, \`fread()\`, \`fwrite()\`, \`fprintf()\`, \`fscanf()\`.
- **Modes:** \`"r"\` (read), \`"w"\` (write), \`"a"\` (append).

## 12. Dynamic Memory Allocation
- **malloc:** Allocates uninitialized memory. \`int *p = (int*)malloc(sizeof(int)*5);\`
- **calloc:** Allocates zero-initialized memory.
- **realloc:** Resizes allocated memory block.
- **free:** Deallocates memory to prevent leaks. \`free(p);\`

## 13. Preprocessor Directives
- **#include:** Includes header files (e.g., \`<stdio.h>\`).
- **#define:** Creates macro constants. \`#define PI 3.14159\`
- **Conditional Compilation:** \`#ifdef\`, \`#ifndef\`.

## 14. Miscellaneous
- **enum:** User-defined type for assigning names to integer constants.
- **typedef:** Creates an alias for a data type. \`typedef unsigned long ulong;\`
- **Command Line Args:** \`int main(int argc, char *argv[])\`
`
  },
  {
    id: "cpp",
    title: "C++",
    category: "Languages",
    content: `
# C++ Programming

## 1. Introduction
- **History:** Created by Bjarne Stroustrup in 1979 as an extension to C.
- **Features:** Object-Oriented, fast, generic programming (templates).
- **Compilation:** Similar to C, but uses compilers like \`g++\` or \`clang++\`.

## 2. Basics
- **Data Types:** Supports all C types plus \`bool\`, \`wchar_t\`, and user-defined \`class\`.
- **References:** Aliases to existing variables. \`int& ref = x;\`

## 3. Operators
- Includes all C operators.
- **Memory Operators:** \`new\` and \`delete\` replace \`malloc\` and \`free\`.
- **Scope Resolution:** \`::\` used to define functions outside a class.

## 4. Input/Output
- Uses I/O streams via \`<iostream>\`.
- \`std::cout << "Value: " << x << std::endl;\`
- \`std::cin >> x;\`

## 5. Control Statements
- Supports standard C control flow structures plus modern range-based for loops: \`for (int x : arr) { ... }\`

## 6. Functions & Overloading
- **Function Overloading:** Multiple functions can have the same name with different parameters.
- **Default Arguments:** \`void func(int a, int b = 10);\`

## 7. Arrays & Vectors
- Standard arrays exist, but \`std::vector\` (from STL) is the standard for dynamic arrays.
  \`\`\`cpp
  #include <vector>
  std::vector<int> v = {1, 2, 3};
  v.push_back(4);
  \`\`\`

## 8. Strings
- Use \`std::string\` instead of char arrays.
- Supports operator overloading: \`str1 + str2\`.

## 9. Pointers & Smart Pointers
- Supports raw C pointers.
- Modern C++ uses \`<memory>\` smart pointers to prevent leaks: \`std::unique_ptr\`, \`std::shared_ptr\`.

## 10. Structures & Classes (OOP)
- **Class:** The blueprint of an object. Default visibility is \`private\`.
- **Encapsulation:** Using getters/setters.
- **Inheritance:** \`class Derived : public Base { ... }\`
- **Polymorphism:** Achieved via \`virtual\` functions and overriding.

## 11. File Handling
- Uses \`<fstream>\`: \`std::ifstream\` for reading, \`std::ofstream\` for writing.

## 12. Dynamic Memory Allocation
- \`int* ptr = new int[10];\` (Allocates array on heap).
- \`delete[] ptr;\` (Frees memory).

## 13. Preprocessor & Templates
- **Templates:** Allows writing generic classes and functions. \`template <typename T> T add(T a, T b)\`

## 14. Miscellaneous
- **Namespaces:** Prevents name conflicts. \`namespace MyLib { ... }\`
- **Exceptions:** \`try\`, \`catch\`, \`throw\` for error handling.
`
  },
  {
    id: "java",
    title: "Java",
    category: "Languages",
    content: `
# Java Programming

## 1. Introduction
- **History:** Created by James Gosling at Sun Microsystems (1995).
- **Features:** Write Once Run Anywhere (WORA), fully Object-Oriented, robust, multithreaded.
- **Compilation:** Source (\`.java\`) -> Bytecode (\`.class\`) -> JVM execution.

## 2. Basics
- **Keywords:** \`public\`, \`class\`, \`static\`, \`void\`.
- **Data Types:** 8 primitives (\`byte\`, \`short\`, \`int\`, \`long\`, \`float\`, \`double\`, \`boolean\`, \`char\`).
- **Constants:** Defined using \`final\` keyword.

## 3. Operators
- Java supports standard operators but does NOT support Operator Overloading (except for \`+\` in strings) or Pointer Arithmetic.

## 4. Input/Output
- **Output:** \`System.out.println("Hello");\`
- **Input:** Use \`Scanner\` class from \`java.util\`.
  \`\`\`java
  Scanner sc = new Scanner(System.in);
  int age = sc.nextInt();
  \`\`\`

## 5. Control Statements
- Standard \`if-else\`, \`switch\`, \`while\`, \`for\`.
- **Enhanced For-Loop:** \`for (String s : list) { ... }\`

## 6. Functions (Methods)
- Methods must belong to a class.
- **Call by Value:** Java is strictly pass-by-value (object references are passed by value).

## 7. Arrays
- Arrays are objects in Java.
- \`int[] arr = new int[5];\`
- Length is a property: \`arr.length\`.

## 8. Strings
- \`String\` is immutable.
- Use \`StringBuilder\` or \`StringBuffer\` for mutable string manipulations.
- Methods: \`.length()\`, \`.substring()\`, \`.equals()\`.

## 9. Pointers (References)
- Java does **NOT** support explicit pointers.
- Variables holding objects are references, but memory addresses cannot be manipulated.

## 10. OOP Concepts
- **Classes/Objects:** Building blocks.
- **Interfaces:** \`interface MyInterface { void doSomething(); }\`
- **Abstract Classes:** Classes that cannot be instantiated.
- **Inheritance:** Uses the \`extends\` keyword (single inheritance only).

## 11. File Handling
- Uses \`java.io\` (\`File\`, \`FileReader\`, \`FileWriter\`) or newer \`java.nio\`.

## 12. Dynamic Memory Allocation
- Memory is allocated dynamically using the \`new\` keyword.
- Deallocation is handled automatically by the **Garbage Collector (GC)**. There is no \`free()\` function.

## 13. Preprocessor Directives
- Java does **NOT** have preprocessor directives like \`#include\` or \`#define\`.
- Uses \`import\` statements to load packages.

## 14. Miscellaneous
- **Enums:** Fully functional classes.
- **Command Line Args:** Passed to \`public static void main(String[] args)\`.
- **Exceptions:** Checked vs Unchecked exceptions.
`
  },
  {
    id: "python",
    title: "Python",
    category: "Languages",
    content: `
# Python Programming

## 1. Introduction
- **History:** Created by Guido van Rossum in 1991.
- **Features:** Interpreted, dynamically typed, high-level, extremely readable (uses indentation).
- **Execution:** Source translated to bytecode, then executed by the Python Virtual Machine (PVM).

## 2. Basics
- **Keywords:** \`def\`, \`class\`, \`import\`, \`pass\`.
- **Data Types:** \`int\`, \`float\`, \`str\`, \`bool\`, \`list\`, \`tuple\`, \`dict\`, \`set\`.
- **Variables:** No type declarations required. \`x = 10\`

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\` (float division), \`//\` (floor division), \`**\` (exponent).
- **Logical:** \`and\`, \`or\`, \`not\` (instead of \`&&\`, \`||\`, \`!\`).
- **Identity/Membership:** \`is\`, \`is not\`, \`in\`, \`not in\`.

## 4. Input/Output
- **Output:** \`print("Hello", x)\`
- **Input:** \`name = input("Enter name: ")\`
- **Formatting:** f-strings are preferred. \`f"My name is {name}"\`

## 5. Control Statements
- **If-Elif-Else:**
  \`\`\`python
  if x > 0:
      print("Positive")
  elif x == 0:
      print("Zero")
  \`\`\`
- **Loops:** \`for i in range(5):\` and \`while x > 0:\`
- Python does **not** have a \`switch\` statement (uses \`match-case\` in 3.10+) or a \`goto\` statement.

## 6. Functions
- Defined using \`def\`.
- **Arguments:** Positional, keyword, default (\`def func(x=10)\`), and arbitrary (\`*args\`, \`**kwargs\`).
- **Lambdas:** Anonymous functions \`lambda x: x * 2\`.

## 7. Lists (Arrays)
- Python uses \`list\` instead of fixed-size arrays.
- Highly dynamic: \`[1, "hello", 3.14]\`
- **Comprehensions:** \`[x**2 for x in range(10)]\`

## 8. Strings
- Immutable sequences of Unicode characters.
- Extremely powerful built-in methods: \`.split()\`, \`.join()\`, \`.replace()\`.
- Slicing: \`text[::-1]\` reverses a string.

## 9. Memory & Pointers
- Python handles memory automatically via Reference Counting and a Garbage Collector.
- There are **no explicit pointers**. Variables are simply labels referencing objects in memory.

## 10. Object-Oriented Programming
- Supports multiple inheritance.
- Classes defined using \`class\`. Methods take \`self\` as the first parameter.
- **Dunder Methods:** \`__init__\` for constructors, \`__str__\` for string representation.

## 11. File Handling
- Uses the \`open()\` function, usually within a context manager.
  \`\`\`python
  with open("file.txt", "r") as f:
      content = f.read()
  \`\`\`

## 12. Dynamic Memory Allocation
- Handled entirely under the hood. No \`malloc\` or \`free\`.

## 13. Preprocessor Directives & Modules
- No preprocessors. Uses \`import module_name\` or \`from module import func\`.

## 14. Miscellaneous
- **Type Hinting:** Optional typing introduced in modern Python. \`def add(a: int, b: int) -> int:\`
- **Command Line Args:** Using \`sys.argv\` or the \`argparse\` module.
`
  },
  {
    id: "javascript",
    title: "JavaScript",
    category: "Languages",
    content: `
# JavaScript Programming

## 1. Introduction
- **History:** Created by Brendan Eich in 1995 for Netscape Navigator.
- **Features:** High-level, Just-In-Time (JIT) compiled, multi-paradigm, prototype-based.
- **Execution:** Runs in browsers (V8 engine) and servers (Node.js).

## 2. Basics
- **Keywords:** \`var\`, \`let\`, \`const\`, \`function\`.
- **Data Types:** \`Number\`, \`String\`, \`Boolean\`, \`Object\`, \`Symbol\`, \`Undefined\`, \`Null\`, \`BigInt\`.
- **Variables:** \`let\` (block scoped), \`const\` (immutable binding).

## 3. Operators
- **Relational:** Uses strict equality \`===\` and \`!==\` to prevent type coercion.
- **Logical:** \`&&\`, \`||\`, \`??\` (Nullish coalescing).
- **Spread/Rest:** \`...\` used to unpack arrays/objects or gather arguments.

## 4. Input/Output
- **Browser:** \`console.log()\`, \`alert()\`, \`prompt()\`, DOM manipulation (\`document.getElementById\`).
- **Format:** Template literals using backticks \`\` \`Hello \${name}\` \`\`.

## 5. Control Statements
- Standard \`if\`, \`switch\`, \`while\`, \`for\`.
- **Array Loops:** \`arr.forEach()\`, \`for...of\` (iterables), \`for...in\` (object keys).

## 6. Functions
- Functions are First-Class Objects (can be passed as arguments).
- **Arrow Functions:** \`const add = (a, b) => a + b;\` (lexical \`this\` binding).
- **Closures:** Inner functions retaining access to outer scope variables.

## 7. Arrays
- Dynamic and can hold mixed types.
- Powerful methods: \`.map()\`, \`.filter()\`, \`.reduce()\`, \`.find()\`.

## 8. Strings
- Immutable. Methods like \`.slice()\`, \`.includes()\`, \`.match()\` (regex).

## 9. Memory & Pointers
- No explicit pointers. Objects and Arrays are passed by reference, primitives by value.
- Managed by an automated Garbage Collector (Mark-and-Sweep algorithm).

## 10. Objects & Prototypes
- Uses Prototypal Inheritance, though ES6 introduced syntactic sugar \`class\`.
- Object literals: \`const user = { name: "Alice", age: 25 };\`
- Destructuring: \`const { name } = user;\`

## 11. File Handling & I/O
- In browsers: File API (File Reader).
- In Node.js: \`fs\` module (\`fs.readFile\`, \`fs.writeFileSync\`).

## 12. Asynchrony
- **Promises:** Object representing eventual completion of async operation.
- **Async/Await:** Syntactic sugar for handling Promises cleanly.
  \`\`\`javascript
  async function getData() {
      const res = await fetch(url);
      const data = await res.json();
      return data;
  }
  \`\`\`

## 13. Modules
- ES Modules (\`import\`, \`export\`) and CommonJS (\`require\`, \`module.exports\`).

## 14. Miscellaneous
- **JSON:** Native support for parsing/stringifying data objects.
- **Event Loop:** Manages concurrency through the Call Stack, Web APIs, and Task Queues.
`
  },
  {
    id: "typescript",
    title: "TypeScript",
    category: "Languages",
    content: `# TypeScript\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "html",
    title: "HTML",
    category: "Languages",
    content: `# HTML\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "css",
    title: "CSS",
    category: "Languages",
    content: `# CSS\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "php",
    title: "PHP",
    category: "Languages",
    content: `
# PHP
## 1. Introduction
- PHP (Hypertext Preprocessor) is a widely-used open source general-purpose scripting language.
- Especially suited for web development and can be embedded into HTML.
- Originally created by Rasmus Lerdorf in 1994.

## 2. Key Features
- Server-side scripting.
- Loosely typed language.
- Interpreted (using Zend Engine).
- Native integration with MySQL.

## 3. Basics
- Variables start with \`$\`.
- Statements end with \`;\`.
- Arrays can be indexed or associative.

## 4. Control Statements
- \`if\`, \`else\`, \`elseif\`, \`switch\`, \`match\` (PHP 8).
- \`while\`, \`do-while\`, \`for\`, \`foreach\`.

## 5. Functions & OOP
- Supports classes, interfaces, traits, and abstract classes.
- Magic methods like \`__construct()\` and \`__destruct()\`.

## 6. Ecosystem
- Frameworks: Laravel, Symfony, CodeIgniter.
- CMS: WordPress, Drupal, Joomla.
- Dependency Manager: Composer.

`
  },
  {
    id: "sql_postgres",
    title: "SQL",
    category: "Languages",
    content: `
# PostgreSQL & SQL
## 1. Introduction
- PostgreSQL is a powerful, open-source object-relational database system (ORDBMS).
- Known for its reliability, feature robustness, and performance.
- Uses and extends the SQL language combined with many features that safely store and scale complex data workloads.

## 2. Key Features
- ACID compliant.
- MVCC (Multi-Version Concurrency Control).
- Support for complex queries, foreign keys, triggers, and views.

## 3. Data Types
- Primitives: Numeric, String, Boolean.
- Advanced: JSONB, XML, Arrays, Hstore.
- Custom types and domains.

## 4. Querying
- \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`.
- \`JOIN\`s (INNER, LEFT, RIGHT, FULL).
- Window Functions and CTEs (\`WITH\` clauses).

## 5. Indexing & Performance
- B-tree, Hash, GiST, SP-GiST, GIN, and BRIN indexes.
- Query planner and \`EXPLAIN ANALYZE\`.

## 6. Security
- Role-based access control.
- Row-Level Security (RLS).

`
  },
  {
    id: "mongodb",
    title: "NoSQL (MongoDB)",
    category: "Languages",
    content: `
# MongoDB (NoSQL)
## 1. Introduction
- MongoDB is a source-available cross-platform document-oriented database program.
- Classified as a NoSQL database program, it uses JSON-like documents with optional schemas.
- Designed for high availability, scalability, and performance.

## 2. Key Features
- Document-oriented (BSON format).
- High availability through replica sets.
- Horizontal scaling through sharding.

## 3. Data Model
- Databases contain Collections.
- Collections contain Documents.
- Dynamic schema (fields can vary between documents).

## 4. CRUD Operations
- \`insertOne()\`, \`insertMany()\`.
- \`find()\`, \`findOne()\`.
- \`updateOne()\`, \`updateMany()\`.
- \`deleteOne()\`, \`deleteMany()\`.

## 5. Aggregation Framework
- Powerful pipeline for data transformation.
- Stages: \`$match\`, \`$group\`, \`$sort\`, \`$project\`, \`$lookup\` (joins).

## 6. Indexing
- Single field, compound, multikey (array), and geospatial indexes.

`
  },
  {
    id: "r",
    title: "R",
    category: "Languages",
    content: `
# R Programming
## 1. Introduction
- R is a programming language for statistical computing and graphics.
- Widely used among statisticians and data miners for data analysis.
- Created by Ross Ihaka and Robert Gentleman in 1993.

## 2. Key Features
- Interpreted language.
- Exceptional data handling and storage facility.
- Massive library of statistical tools (CRAN).

## 3. Data Structures
- Vectors, Matrices, Arrays.
- Data Frames (tabular data).
- Lists (collections of different types).

## 4. Data Visualization
- Base graphics system.
- \`ggplot2\`: Powerful grammar of graphics package.
- \`shiny\`: Web applications in R.

## 5. Ecosystem
- \`dplyr\`, \`tidyr\` for data manipulation (Tidyverse).
- Built-in statistical tests (t-tests, ANOVA, linear regression).

## 6. IDEs
- RStudio is the standard IDE for R development.

`
  },
  {
    id: "matlab",
    title: "MATLAB",
    category: "Languages",
    content: `
# MATLAB
## 1. Introduction
- MATLAB (Matrix Laboratory) is a proprietary multi-paradigm programming language and numeric computing environment developed by MathWorks.
- Used primarily in engineering, physics, and applied mathematics.

## 2. Key Features
- Matrix manipulations and linear algebra.
- Plotting of functions and data.
- Implementation of algorithms.
- Creation of user interfaces.

## 3. Basics
- Everything is a matrix.
- \`1:10\` creates an array from 1 to 10.
- No need to pre-allocate arrays (though it improves performance).

## 4. Toolboxes
- Simulink for multi-domain simulation and model-based design.
- Signal Processing, Image Processing, Control Systems, Machine Learning.

## 5. Control Flow
- \`if\`, \`elseif\`, \`else\`.
- \`for\`, \`while\` loops.
- \`switch\`, \`case\`.

## 6. File I/O
- \`load\`, \`save\` for workspace variables.
- \`readmatrix\`, \`writematrix\` for CSV/Excel data.

`
  },
  {
    id: "csharp",
    title: "C#",
    category: "Languages",
    content: `
# C#
## 1. Introduction
- C# is a modern, object-oriented, and type-safe programming language developed by Microsoft.
- Heavily utilized in enterprise software, game development (Unity), and web backends.

## 2. Key Features
- Statically typed, compiled.
- Runs on the .NET runtime.
- Automatic garbage collection.
- Supports asynchronous programming natively (\`async\`/\`await\`).

## 3. Object-Oriented Principles
- Classes, Structs, Interfaces, Enums, Records.
- Properties (getters/setters).
- Single inheritance, multiple interface implementation.

## 4. Advanced Language Features
- LINQ (Language Integrated Query) for querying collections.
- Generics for type-safe reusable code.
- Delegates and Events.
- Pattern matching.

## 5. Ecosystem
- ASP.NET Core for web APIs and MVC apps.
- Entity Framework Core (ORM).
- Unity for 2D/3D game development.

## 6. Tooling
- Visual Studio and Visual Studio Code.
- NuGet package manager.

`
  },
  {
    id: "dotnet",
    title: ".NET Framework",
    category: "Languages",
    content: `
# .NET Framework / .NET Core
## 1. Introduction
- .NET is a free, cross-platform, open-source developer platform created by Microsoft.
- Unified platform for building web, mobile, desktop, cloud, and IoT apps.

## 2. Key Components
- Common Language Runtime (CLR): The execution engine.
- Base Class Library (BCL): Extensive standard library.
- SDK: Compilers, CLI tools (\`dotnet\`).

## 3. Ecosystem
- C#, F#, and Visual Basic.
- ASP.NET Core for web development.
- Entity Framework Core for data access.
- MAUI / Xamarin for mobile/desktop UI.

## 4. Execution Model
- Code is compiled to Intermediate Language (IL).
- IL is Just-In-Time (JIT) compiled to machine code by the CLR.
- Supports Ahead-Of-Time (AOT) compilation.

## 5. Dependency Management
- NuGet: The package manager for .NET.
- Built-in Dependency Injection (DI) container.

## 6. Performance
- Highly optimized, ranking among the fastest backend web frameworks (ASP.NET Core).

`
  },
  {
    id: "ruby",
    title: "Ruby",
    category: "Languages",
    content: `
# Ruby
## 1. Introduction
- Ruby is a dynamic, open source programming language with a focus on simplicity and productivity.
- Created by Yukihiro "Matz" Matsumoto in 1995.
- "Everything is an object."

## 2. Key Features
- Interpreted, dynamically typed.
- Pure object-oriented language.
- Highly readable, English-like syntax.
- Powerful metaprogramming capabilities.

## 3. Syntax Basics
- No semicolons required.
- Implicit returns from methods.
- Blocks, Procs, and Lambdas for functional programming patterns.
  \`\`\`ruby
  [1, 2, 3].map { |n| n * 2 }
  \`\`\`

## 4. Object-Oriented Programming
- Classes and Modules.
- Mixins (using \`include\` and \`extend\` with modules) instead of multiple inheritance.
- Duck typing: "If it walks like a duck..."

## 5. Ecosystem
- RubyGems: Package manager.
- Ruby on Rails: Massive, convention-over-configuration web framework.
- RSpec: Testing framework.

## 6. Community & Philosophy
- MINASWAN: "Matz is nice and so we are nice."
- Focus on developer happiness over raw performance.

`
  },
  {
    id: "bash",
    title: "Bash/Shell",
    category: "Languages",
    content: `
# Bash/Shell Scripting
## 1. Introduction
- Bash (Bourne Again SHell) is a Unix shell and command language.
- The default login shell for most Linux distributions and macOS (historically).
- Used for system administration, automation, and CI/CD pipelines.

## 2. Key Features
- Command line interpreter.
- Pipelining \`|\` to chain commands (output of one is input to next).
- Redirection \`>\`, \`<\`, \`>>\`.

## 3. Variables & Data Types
- Typeless variables (treated as strings by default).
- Environment variables (\`$PATH\`, \`$USER\`).
- Arrays (1D only).

## 4. Control Structures
- \`if [ condition ]; then ... fi\`.
- \`for var in list; do ... done\`.
- \`while [ condition ]; do ... done\`.
- \`case\` statements.

## 5. Functions
- Defined as \`function_name() { ... }\`.
- Arguments accessed via \`$1\`, \`$2\`, etc.
- Return codes (\`$?\`) rather than returning values directly.

## 6. Essential Utilities
- \`grep\` (searching), \`sed\` (stream editing), \`awk\` (text processing).
- \`find\`, \`xargs\`, \`curl\`, \`jq\`.

`
  },
  {
    id: "powershell",
    title: "PowerShell",
    category: "Languages",
    content: `
# PowerShell
## 1. Introduction
- PowerShell is a task automation and configuration management program from Microsoft.
- Consists of a command-line shell and associated scripting language.
- Built on the .NET framework.

## 2. Key Features
- Object-oriented shell (passes objects between commands, not raw text).
- Cross-platform (PowerShell Core runs on Windows, Linux, macOS).
- Deep integration with Windows OS and Active Directory.

## 3. Cmdlets
- Commands in PowerShell are called "cmdlets" (Command-Lets).
- Follow a Verb-Noun naming convention (e.g., \`Get-Process\`, \`Stop-Service\`).

## 4. Variables & Data Types
- Variables start with \`$\`.
- Strongly typed variables possible (e.g., \`[int]$count = 5\`).
- Arrays and Hash tables (\`@{}\`, \`@()\`).

## 5. Control Flow
- \`if\`, \`else\`, \`switch\`.
- \`foreach\`, \`for\`, \`while\`, \`do-while\`.
- Pipeline processing: \`Get-Process | Where-Object CPU -gt 100\`.

## 6. Use Cases
- IT Administration and Active Directory management.
- Azure cloud automation.
- CI/CD scripting in Windows environments.

`
  },
  {
    id: "go",
    title: "Go",
    category: "Languages",
    content: `
# Go (Golang)
## 1. Introduction
- Go is a statically typed, compiled programming language designed at Google by Robert Griesemer, Rob Pike, and Ken Thompson.
- Designed for multicore, networked machines, and large codebases.

## 2. Key Features
- Compiled directly to machine code (fast execution, single binary output).
- Built-in concurrency primitives (Goroutines, Channels).
- Garbage collected.
- Fast compilation times.

## 3. Syntax & Types
- Strictly typed but uses type inference (\`:=\`).
- No classes or inheritance; uses Structs and Interfaces.
- Implicit interface implementation (structural typing).

## 4. Concurrency ⭐
- **Goroutines:** Lightweight threads managed by the Go runtime. \`go function()\`
- **Channels:** Typed conduits for goroutines to communicate and synchronize.

## 5. Error Handling
- No exceptions (\`try/catch\`).
- Errors are returned as normal values.
  \`\`\`go
  result, err := doSomething()
  if err != nil { return err }
  \`\`\`

## 6. Ecosystem
- Standard library is incredibly rich (built-in HTTP server, JSON parsing).
- \`go mod\` for dependency management.
- Frameworks: Gin, Fiber, Echo (though standard library is often enough).

`
  },
  {
    id: "rust",
    title: "Rust",
    category: "Languages",
    content: `
# Rust
## 1. Introduction
- Rust is a multi-paradigm, high-level, general-purpose programming language designed for performance and safety.
- Created by Graydon Hoare at Mozilla Research.
- "Blazingly fast and memory-efficient."

## 2. Key Features
- **Memory Safety:** Guarantees memory safety without a garbage collector.
- **Ownership Model:** The core concept of Rust that manages memory and data races.
- **Fearless Concurrency:** Prevents data races at compile time.

## 3. The Ownership System ⭐
- Every value has a single "owner".
- When the owner goes out of scope, the value is dropped.
- **Borrowing:** Passing references (\`&T\` or \`&mut T\`) instead of transferring ownership.
- **Lifetimes:** Annotations telling the compiler how long references are valid.

## 4. Types & Enums
- Statically typed with strong type inference.
- Powerful \`enum\`s that can carry data (Algebraic Data Types).
- \`Option<T>\` (handles nullability) and \`Result<T, E>\` (handles errors) replacing exceptions.

## 5. Traits
- Similar to interfaces in other languages.
- Used to define shared behavior.

## 6. Tooling
- \`cargo\`: The Rust package manager and build system.
- Crates.io: The Rust community's crate registry.
- \`rust-analyzer\`: Exceptional IDE support.

`
  },
  {
    id: "kotlin",
    title: "Kotlin",
    category: "Languages",
    content: `
# Kotlin
## 1. Introduction
- Kotlin is a cross-platform, statically typed, general-purpose programming language with type inference.
- Developed by JetBrains and officially supported by Google for Android development.
- Fully interoperable with Java.

## 2. Key Features
- Runs on the JVM, compiles to JavaScript, or native code (Kotlin/Native).
- Null safety built into the type system (preventing NullPointerExceptions).
- Concise syntax reducing boilerplate code.

## 3. Syntax Basics
- \`val\` (read-only/immutable) and \`var\` (mutable).
- Type inference: \`val name = "Kotlin"\`.
- No semicolons needed.
- String interpolation: \`println("Hello $name")\`.

## 4. Advanced Features
- **Data Classes:** Automatically generates getters, setters, \`equals()\`, \`hashCode()\`, \`toString()\`.
- **Extension Functions:** Add methods to existing classes without inheriting them.
- **Coroutines:** Lightweight threads for asynchronous and non-blocking programming.

## 5. Object-Oriented & Functional
- Supports classes, interfaces, and single inheritance.
- First-class functions, lambdas, and higher-order functions.
- Smart casts: Automatic type casting after checks.

## 6. Ecosystem
- Android Studio default language.
- Ktor, Spring Boot for backend development.
- Multiplatform Mobile (KMM) for sharing code between iOS and Android.

`
  },
  {
    id: "swift",
    title: "Swift",
    category: "Languages",
    content: `
# Swift
## 1. Introduction
- Swift is a powerful and intuitive programming language for iOS, iPadOS, macOS, tvOS, and watchOS.
- Created by Apple in 2014 as a replacement for Objective-C.
- Open-sourced in 2015.

## 2. Key Features
- Fast, compiled language (uses LLVM).
- Safe by design (optionals, memory safety).
- Modern, clean syntax.
- Protocol-Oriented Programming paradigm.

## 3. Syntax Basics
- \`let\` for constants, \`var\` for variables.
- Type inference.
- **Optionals:** \`String?\` handles absence of a value safely. Unwrapped using \`if let\` or \`guard let\`.

## 4. Data Structures
- Structs and Classes. (Structs are value types, Classes are reference types).
- Powerful Enums with associated values.
- Tuples for grouping multiple values.

## 5. Memory Management
- Uses ARC (Automatic Reference Counting).
- No garbage collector, but memory is managed automatically.
- Requires \`weak\` and \`unowned\` references to prevent retain cycles.

## 6. Ecosystem
- Xcode IDE.
- SwiftUI: Declarative framework for building user interfaces.
- Swift Package Manager (SPM).

`
  },
  {
    id: "dart",
    title: "Dart",
    category: "Languages",
    content: `
# Dart
## 1. Introduction
- Dart is a client-optimized language for fast apps on any platform.
- Developed by Google.
- Best known as the primary language for the Flutter UI toolkit.

## 2. Key Features
- Object-oriented, class-based, single inheritance language.
- C-style syntax.
- Optionally typed, with Sound Null Safety.
- Compiles to ARM/x64 machine code for mobile/desktop, and to JavaScript for the web.

## 3. Execution Models
- **JIT (Just-In-Time):** Used during development for sub-second stateful hot reload.
- **AOT (Ahead-Of-Time):** Used in production for fast startup and predictable native performance.

## 4. Syntax Basics
- \`var\`, \`final\`, \`const\`.
- Functions are first-class objects.
- Futures and Streams for asynchronous programming (\`async\`/\`await\`).

## 5. Object-Oriented Features
- Classes, Interfaces (implicit), and Mixins.
- Factory constructors.
- Extension methods.

## 6. Ecosystem
- Flutter framework for building natively compiled applications for mobile, web, and desktop from a single codebase.
- Pub package manager (\`pub.dev\`).

`
  },
  {
    id: "scala",
    title: "Scala",
    category: "Languages",
    content: `
# Scala
## 1. Introduction
- Scala combines object-oriented and functional programming in one concise, high-level language.
- Name stands for "Scalable Language".
- Runs on the JVM and is fully interoperable with Java.

## 2. Key Features
- Statically typed with powerful type inference.
- Immutable data structures by default.
- Pattern matching.
- Implicit conversions and parameters.

## 3. Functional Programming
- Functions are first-class citizens.
- Supports currying, partial application, and higher-order functions.
- Pure functions and side-effect management.

## 4. Object-Oriented Programming
- Everything is an object (no primitive types).
- Traits (similar to Java interfaces but can contain concrete methods and fields).
- Case classes for immutable data modeling (like records/data classes).

## 5. Concurrency
- Historically relied on the Actor model (Akka framework).
- Uses \`Future\` and \`Promise\` for non-blocking asynchronous execution.

## 6. Ecosystem
- Apache Spark (Big Data processing) is written in Scala.
- Play Framework for web development.
- sbt (Scala Build Tool).

`
  },
  {
    id: "julia",
    title: "Julia",
    category: "Languages",
    content: `
# Julia
## 1. Introduction
- Julia is a high-level, high-performance, dynamic programming language.
- Designed specifically for numerical computing, data science, and machine learning.
- "Walks like Python, runs like C."

## 2. Key Features
- Just-In-Time (JIT) compiled using LLVM (fast execution).
- Dynamically typed with optional type annotations.
- Multiple Dispatch is the core paradigm.
- Built-in package manager.

## 3. Multiple Dispatch ⭐
- Functions can have multiple implementations (methods) based on the types of all arguments.
- Allows for highly generic and composable code without the overhead of object-oriented dispatch.

## 4. Syntax & Mathematical focus
- Array operations are highly optimized.
- 1-based indexing (unlike Python/C).
- Mathematical syntax: \`2x\` instead of \`2 * x\` is valid syntax.
- Built-in support for complex numbers and matrices.

## 5. Metaprogramming
- Lisp-like macros allow generating Julia code dynamically.

## 6. Ecosystem
- DifferentialEquations.jl (world-class ODE solvers).
- Flux.jl (Machine Learning).
- Pluto.jl (Reactive notebooks).

`
  },
  {
    id: "haskell",
    title: "Haskell",
    category: "Languages",
    content: `
# Haskell
## 1. Introduction
- Haskell is an advanced, purely functional programming language.
- Known for its strong static type system and lazy evaluation.
- Named after logician Haskell Curry.

## 2. Key Features
- **Purely Functional:** Functions have no side effects (no mutating variables, no printing to console inside a pure function).
- **Lazy Evaluation:** Expressions are not evaluated until their results are needed. Enables infinite data structures.
- **Strong Static Typing:** Type inference is powerful (Hindley-Milner type system).

## 3. Core Concepts
- **Immutability:** Once a variable is bound, it cannot change.
- **Higher-Order Functions:** \`map\`, \`filter\`, \`fold\`.
- **Pattern Matching:** Deconstructing data types in function definitions.
- **Type Classes:** Similar to interfaces, defining behavior for types (e.g., \`Eq\`, \`Ord\`, \`Show\`).

## 4. Managing Side Effects
- Uses **Monads** (like \`IO\`) to handle state, input/output, and side effects in a pure way.
- "A monad is just a monoid in the category of endofunctors."

## 5. Ecosystem
- GHC (Glasgow Haskell Compiler) is the standard compiler.
- Stack and Cabal for package management.
- Hackage (package repository).

`
  },
  {
    id: "lisp",
    title: "Lisp",
    category: "Languages",
    content: `
# Lisp
## 1. Introduction
- Lisp (LISt Processing) is one of the oldest high-level programming languages (created in 1958 by John McCarthy).
- Pioneered functional programming, tree data structures, automatic storage management, dynamic typing, and the read-eval-print loop (REPL).

## 2. Key Dialects
- **Common Lisp:** Industrial-strength, multi-paradigm.
- **Scheme:** Minimalist, academic, focuses on elegant design.
- **Clojure:** Modern Lisp running on the JVM, focused on concurrency and immutability.

## 3. Syntax (S-expressions)
- Code is written in Fully Parenthesized Prefix Notation.
- \`(+ 1 2)\` instead of \`1 + 2\`.
- \`(defun square (x) (* x x))\`

## 4. Code is Data (Homoiconicity)
- Lisp code is written using the same data structures (lists) that the language manipulates.
- Allows for the most powerful macro system in any language, enabling developers to create new syntax and DSLs.

## 5. Key Features
- Dynamic typing.
- Garbage collection.
- Highly interactive development (modifying running programs).

## 6. Legacy
- Deeply influential in Artificial Intelligence research in the 70s and 80s.
- Emacs editor is highly extensible via Emacs Lisp.

`
  },
  {
    id: "prolog",
    title: "Prolog",
    category: "Languages",
    content: `
# Prolog
## 1. Introduction
- Prolog (PROgramming in LOGic) is a logic programming language associated with artificial intelligence and computational linguistics.
- Declarative paradigm: You describe the *logic* of the problem, and the interpreter finds the *solution*.

## 2. Key Concepts
- **Facts:** Basic assertions about the world. \`parent(john, mary).\`
- **Rules:** Logical inferences based on facts. \`grandparent(X, Y) :- parent(X, Z), parent(Z, Y).\`
- **Queries:** Asking the system questions. \`?- grandparent(john, X).\`

## 3. How it Works
- Unification: Matching variables to terms to satisfy goals.
- Backtracking: Searching for alternatives when a chosen path fails.

## 4. Syntax
- Variables start with an Uppercase letter (\`X\`, \`Person\`).
- Atoms (constants) start with a lowercase letter (\`john\`, \`apple\`).

## 5. Use Cases
- Expert systems.
- Natural Language Processing (NLP).
- Automated theorem proving.
- Constraint logic programming.

## 6. Ecosystem
- SWI-Prolog is the most popular open-source implementation.

`
  },
  {
    id: "pascal",
    title: "Pascal",
    category: "Languages",
    content: `
# Pascal
## 1. Introduction
- Pascal is an imperative and procedural programming language designed by Niklaus Wirth in 1970.
- Intended to encourage good programming practices using structured programming and data structuring.

## 2. Key Features
- Highly structured and readable.
- Strong static typing.
- Extensively used in teaching programming in the 80s and 90s.

## 3. Structure
- Programs are divided into blocks (Header, Declarations, Body).
- Uses \`begin\` and \`end\` instead of curly braces.
  \`\`\`pascal
  program HelloWorld;
  begin
      writeln('Hello, World!');
  end.
  \`\`\`

## 4. Modern Implementations
- **Delphi / Object Pascal:** Added object-oriented features, widely used for rapid application development (RAD) on Windows.
- **Free Pascal:** Open-source, cross-platform compiler.

## 5. Legacy
- Influenced the design of many later languages (including Ada, Java, and C#).

`
  },
  {
    id: "cobol",
    title: "COBOL",
    category: "Languages",
    content: `
# COBOL
## 1. Introduction
- COBOL (Common Business-Oriented Language) is a compiled English-like computer programming language designed for business use.
- Created in 1959 by the CODASYL committee (heavily influenced by Grace Hopper).

## 2. Key Features
- Designed to be readable by managers and non-programmers.
- Excellent at processing massive volumes of batch data and financial records.
- Fixed-point decimal arithmetic (prevents floating-point rounding errors).

## 3. Structure
- Programs are divided into four Divisions:
  1. **Identification Division:** Metadata (author, program name).
  2. **Environment Division:** Hardware/OS dependencies.
  3. **Data Division:** Variable declarations and file structures.
  4. **Procedure Division:** The actual code/logic.

## 4. Syntax
- Sentences end with a period \`.\`.
- Highly verbose: \`ADD 1 TO COUNTER GIVING NEW-COUNTER.\`

## 5. Legacy & Relevance
- Trillions of dollars in financial transactions still pass through COBOL mainframes daily.
- High demand for maintainers of legacy systems.

`
  },
  {
    id: "assembly",
    title: "Assembly",
    category: "Languages",
    content: `
# Assembly Language
## 1. Introduction
- Assembly is any low-level programming language in which there is a very strong correspondence between the instructions in the language and the architecture's machine code instructions.
- Specific to particular computer architectures (x86, ARM, MIPS).

## 2. Key Features
- Mnemonics: Uses human-readable abbreviations (e.g., \`MOV\`, \`ADD\`, \`JMP\`) instead of binary opcodes.
- Direct hardware and memory access.
- No variables, only hardware registers and memory addresses.

## 3. Registers & Stack
- **Registers:** Extremely fast, small memory locations inside the CPU (e.g., EAX, EBX, RSP).
- **Stack:** Used for storing return addresses, local variables, and passing parameters.

## 4. Execution
- Requires an Assembler (like NASM, MASM, or GAS) to translate to object code.
- Linker creates the final executable.

## 5. Use Cases
- Operating system kernels and bootloaders.
- High-performance algorithms and cryptography.
- Reverse engineering and malware analysis.
- Embedded systems with extreme resource constraints.

## 6. Challenges
- Highly verbose and complex.
- Non-portable across different CPU architectures.

`
  },
  {
    id: "objective_c",
    title: "Objective-C",
    category: "Languages",
    content: `
# Objective-C
## 1. Introduction
- Objective-C is a general-purpose, object-oriented programming language that adds Smalltalk-style messaging to the C programming language.
- Was the primary language used by Apple for macOS and iOS before Swift.

## 2. Key Features
- Strict superset of C (any valid C code is valid Objective-C).
- Dynamic runtime and message passing.

## 3. Message Passing ⭐
- Instead of "calling a method", you "send a message" to an object.
- Syntax uses square brackets:
  \`\`\`objective-c
  [myObject doSomethingWith: parameter];
  \`\`\`

## 4. Memory Management
- Originally manual retain-release (MRR).
- Modern Objective-C uses Automatic Reference Counting (ARC), which inserts retain/release calls at compile time.

## 5. Headers & Implementation
- Uses \`.h\` files for interface declarations.
- Uses \`.m\` files for class implementation.

## 6. Legacy
- Largely superseded by Swift for new iOS/macOS development.
- Vast amounts of legacy Apple ecosystem code and frameworks remain in Objective-C.

`
  },
  {
    id: "groovy",
    title: "Groovy",
    category: "Languages",
    content: `
# Groovy
## 1. Introduction
- Apache Groovy is an optionally typed, dynamic language for the Java platform.
- Aimed at improving developer productivity thanks to a concise, familiar, and easy-to-learn syntax.

## 2. Key Features
- Runs on the JVM and seamlessly integrates with all Java classes and libraries.
- Supports both static and dynamic typing.
- Metaprogramming capabilities (AST transformations).

## 3. Syntax Improvements over Java
- Optional semicolons.
- Closures (blocks of code as first-class objects).
- String interpolation ("GStrings").
- Built-in syntax for Lists, Maps, and Regular Expressions.

## 4. Scripting
- Excellent for writing quick scripts running on the JVM.
- No need for \`public static void main\` boilerplates.

## 5. Ecosystem & Use Cases
- **Gradle:** The popular build automation tool uses Groovy (and Kotlin) as its DSL.
- **Grails:** A powerful web framework modeled after Ruby on Rails.
- **Jenkins:** CI/CD pipeline definitions (Jenkinsfiles) are written in Groovy.

`
  },
  {
    id: "elixir",
    title: "Elixir",
    category: "Languages",
    content: `
# Elixir
## 1. Introduction
- Elixir is a dynamic, functional language designed for building scalable and maintainable applications.
- Runs on the Erlang VM (BEAM), known for creating low-latency, distributed, and fault-tolerant systems.
- Created by José Valim.

## 2. Key Features
- Purely functional paradigm (immutable data).
- Ruby-like, developer-friendly syntax.
- Exceptional concurrency model using the Actor model.

## 3. Concurrency (The Actor Model) ⭐
- Code runs inside lightweight threads of execution called "processes" (not OS processes).
- Millions of processes can run concurrently.
- Processes share no memory; they communicate by passing messages.

## 4. Fault Tolerance
- "Let it crash" philosophy.
- Supervisors monitor processes and automatically restart them if they fail, self-healing the system.

## 5. Pattern Matching & Pipe Operator
- Extensive use of pattern matching in variable binding and function signatures.
- Pipe operator \`|>\` chains function calls, improving readability:
  \`data |> transform() |> save()\`

## 6. Ecosystem
- **Phoenix Framework:** High-performance web framework capable of handling millions of concurrent WebSocket connections (LiveView).
- **Mix:** Build tool and package manager.

`
  },
  {
    id: "erlang",
    title: "Erlang",
    category: "Languages",
    content: `
# Erlang
## 1. Introduction
- Erlang is a functional, concurrent, general-purpose programming language and runtime system.
- Originally developed by Ericsson in 1986 to build robust telecommunication systems.

## 2. Key Features
- Designed for distributed, fault-tolerant, soft-real-time systems.
- 99.9999999% (Nine Nines) uptime reputation.
- Hot code swapping (updating code without stopping the system).

## 3. The BEAM VM
- The Erlang virtual machine (BEAM) schedules lightweight processes across CPU cores efficiently.
- Shared nothing architecture (processes communicate via mailboxes).

## 4. Syntax
- Distinct, Prolog-influenced syntax.
- Variables must start with a Capital letter.
- Statements end with a period \`.\`, clauses end with a semicolon \`;\`, and lines with a comma \`,\`.

## 5. OTP (Open Telecom Platform)
- A massive standard library and set of design principles for building fault-tolerant systems (GenServers, Supervisors, Applications).

## 6. Ecosystem & Legacy
- Powers massive messaging infrastructure (WhatsApp backend, RabbitMQ).
- Serves as the foundation for modern languages like Elixir and Gleam.

`
  },
  {
    id: "fsharp",
    title: "F#",
    category: "Languages",
    content: `
# F#
## 1. Introduction
- F# is a functional-first, general-purpose, strongly typed programming language.
- Part of the .NET ecosystem, interoperable with C# and the Base Class Library.
- Created by Don Syme at Microsoft Research.

## 2. Key Features
- Functional paradigm by default (immutability, expressions over statements).
- Excellent support for Object-Oriented and Imperative programming when needed.
- Type Inference (rarely need to declare types).

## 3. Syntax Basics
- Indentation sensitive (like Python).
- \`let\` bindings for immutability.
- Pipe forward operator \`|>\` for chaining operations.

## 4. Advanced Types
- **Discriminated Unions:** Algebraic data types for modeling complex domains safely.
- **Record Types:** Immutable data aggregates with structural equality.
- **Pattern Matching:** Extremely powerful mechanism for branching based on data shapes.

## 5. Type Providers ⭐
- A unique F# feature that generates strongly-typed representations of external data sources (JSON, SQL, CSV) at compile time without code generation steps.

## 6. Use Cases
- Financial modeling, scientific computing, data science, and web backends (Giraffe, SAFE Stack).

`
  },
  {
    id: "zig",
    title: "Zig",
    category: "Languages",
    content: `
# Zig
## 1. Introduction
- Zig is a general-purpose programming language and toolchain for maintaining robust, optimal, and reusable software.
- Intended to be a modern, safer drop-in replacement for C.

## 2. Key Features
- No hidden control flow.
- No hidden memory allocation.
- No preprocessor, no macros (uses compile-time code execution \`comptime\`).
- Functions as a C/C++ compiler out of the box.

## 3. Memory Management
- Manual memory management like C.
- Passing explicit Allocators to functions that need memory.
- Helps prevent hidden allocations and enables custom allocation strategies (e.g., Arena allocators).

## 4. Error Handling
- No exceptions.
- Errors are values. Uses \`!\` for error union types and \`catch\`/\`try\` for control flow.
- Highly visible error paths.

## 5. Comptime ⭐
- Zig executes arbitrary code at compile-time to achieve generic programming and metaprogramming, replacing complex macro systems or templates.

## 6. Ecosystem & Tooling
- First-class cross-compilation support.
- Can compile and link C code directly alongside Zig code.
- Increasingly adopted in systems programming (e.g., Bun runtime is written in Zig).

`
  },
  {
    id: "crystal",
    title: "Crystal",
    category: "Languages",
    content: `# Crystal\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "nim",
    title: "Nim",
    category: "Languages",
    content: `
# Nim
## 1. Introduction
- Nim is a statically typed compiled systems programming language.
- Combines concepts from Python, Ada, and Modula.
- "Python-like syntax, C-like speed."

## 2. Key Features
- Compiles to C, C++, or JavaScript.
- Highly efficient and produces small native binaries.
- Indentation-based syntax.

## 3. Memory Management
- Flexible memory management.
- Supports ARC/ORC (Automatic Reference Counting) for predictable performance without tracing garbage collection pauses.

## 4. Metaprogramming
- Exceptional metaprogramming through an Abstract Syntax Tree (AST) based macro system.
- Macros can generate code at compile time, allowing the creation of powerful Domain Specific Languages (DSLs).

## 5. Object-Oriented & Functional
- Uses UFCS (Uniform Function Call Syntax): \`f(x)\` can be written as \`x.f()\`.
- Supports generics, templates, and iterators.

## 6. Use Cases
- Game development, CLI tools, web development, and embedded systems.

`
  },
  {
    id: "hack",
    title: "Hack",
    category: "Languages",
    content: `# Hack\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "express",
    title: "Express.js",
    category: "Backend",
    content: `# Express.js\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "cassandra",
    title: "Cassandra",
    category: "Databases",
    content: `# Cassandra\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "dynamodb",
    title: "DynamoDB",
    category: "Databases",
    content: `# DynamoDB\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "aws",
    title: "AWS Cloud",
    category: "DevOps",
    content: `# AWS Cloud\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
  {
    id: "cloud_computing",
    title: "Cloud Computing",
    category: "DevOps",
    content: `# Cloud Computing\n
## 1. Introduction
- **History:** The origins and evolution of the language.
- **Features:** Key paradigms and selling points.
- **Structure:** Basic anatomy of a program.
- **Compilation:** How the code is transformed into machine execution.

## 2. Basics
- **Keywords:** Reserved words with special meaning.
- **Identifiers:** Naming variables and functions.
- **Variables & Data Types:** Storing primitives and objects.
- **Constants:** Immutable values.

## 3. Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\`
- **Relational:** \`==\`, \`!=\`, \`<\`, \`>\`
- **Logical:** \`&&\`, \`||\`, \`!\`
- **Assignment:** \`=\`, \`+=\`, \`-=\`
- **Increment/Decrement:** \`++\`, \`--\`
- **Bitwise:** \`&\`, \`|\`, \`^\`, \`<<\`, \`>>\`
- **Ternary:** \`condition ? a : b\`

## 4. Input/Output
- Handling standard input and output streams.
- Format specifiers and interpolation.

## 5. Control Statements
- **Conditionals:** \`if\`, \`if-else\`, \`switch\`
- **Loops:** \`for\`, \`while\`, \`do-while\`
- **Jump Statements:** \`break\`, \`continue\`, \`goto\`

## 6. Functions
- **Declaration & Definition:** Creating reusable blocks.
- **Parameters:** Call by value vs Call by reference.
- **Recursion:** Functions calling themselves.

## 7. Arrays
- 1D Arrays
- 2D Arrays
- Multidimensional Arrays

## 8. Strings
- Declaration and memory representation.
- Built-in string manipulation functions.

## 9. Memory & Advanced Types (e.g., Pointers/References)
- Memory allocation concepts.
- Referencing and dereferencing.

## 10. Structures & OOP
- Grouping data (Structs, Classes, Unions).
- Object-Oriented Principles.

## 11. File Handling
- File operations (open, close).
- Read/Write streams.

## 12. Dynamic Memory Allocation
- Manual vs Automatic memory management (malloc/free vs Garbage Collection).

## 13. Preprocessor Directives & Modules
- Imports, includes, and macros.

## 14. Miscellaneous
- Enumerations (\`enum\`).
- Type aliases (\`typedef\`).
- Command-line arguments.
`
  },
];