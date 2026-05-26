export const courseList = [
  {
    id: 1,
    title: 'Introduction to Artificial Intelligence',
    level: 'Beginner',
    duration: '8 Weeks',
    students: '12.5k',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    tag: 'AI Fundamentals',
    price: 49.99,
    rating: 4.8,
    instructor: {
      name: 'Dr. Alan Turing',
      role: 'Head of AI Research at ILMS',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&q=80'
    },
    description: 'Dive deep into the fundamentals of Artificial Intelligence. This course covers everything from basic machine learning algorithms to modern neural networks. You will learn how to build your own AI models using Python and PyTorch.',
    prerequisites: ['Basic Python knowledge', 'High school level mathematics'],
    syllabus: [
      { week: 1, title: 'Introduction to AI & Machine Learning' },
      { week: 2, title: 'Linear Regression & Classification' },
      { week: 3, title: 'Introduction to Neural Networks' },
      { week: 4, title: 'Training Deep Networks (Backpropagation)' },
      { week: 5, title: 'Computer Vision Basics' },
      { week: 6, title: 'Natural Language Processing Fundamentals' },
      { week: 7, title: 'Ethics in AI' },
      { week: 8, title: 'Final Project: Building an Image Classifier' }
    ],
    demoLessons: [
      {
        title: "1. What is a Neural Network?",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/ad79nYk2keg",
        duration: "10:24",
        content: `
### Understanding the Basics
A Neural Network is a computational model inspired by the way biological neural networks in the human brain process information. It consists of interconnected nodes, often called artificial neurons or perceptrons.

#### Key Components:
1. **Input Layer**: Receives the initial data.
2. **Hidden Layers**: Performs computations and feature extraction. Deep learning involves multiple hidden layers.
3. **Output Layer**: Produces the final prediction or classification.

#### How it Learns
Neural networks learn through a process called **Backpropagation**. By comparing its prediction to the actual correct answer, the network calculates the error (loss) and updates its internal weights to minimize this error in the future.
`
      },
      {
        title: "2. Setting up your Python Environment",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/qI3P7zMMsgY",
        duration: "15:30",
        content: `
### Getting Started with AI Tools
Before we dive into writing AI models, we need to set up a robust environment. We recommend using **Anaconda** or standard **Python virtual environments (venv)**.

#### Step 1: Install Python
Ensure you have Python 3.8+ installed on your system.

#### Step 2: Install PyTorch
PyTorch is our primary deep learning framework. Run the following command in your terminal:
\`pip install torch torchvision torchaudio\`

#### Step 3: Jupyter Notebooks
Jupyter Notebooks are essential for AI experimentation. They allow you to run code in blocks and see visualizations instantly.
`
      },
      {
        title: "3. Linear Regression Fundamentals",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/3dhcmeOTZ_Q",
        duration: "20:45",
        content: `
### The Simplest ML Algorithm
Linear regression is a statistical method for modeling the relationship between a scalar response and one or more explanatory variables.

#### The Equation of a Line
\`y = mx + b\`
Where \`m\` is the slope (weight) and \`b\` is the y-intercept (bias). In ML, we aim to find the optimal \`m\` and \`b\` that minimizes the distance between our predicted line and the actual data points.

#### Gradient Descent
We use an optimization algorithm called Gradient Descent to iteratively tweak \`m\` and \`b\` by calculating the derivative of the error function.
`
      },
      {
        title: "4. Building your first Image Classifier",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/NMiNCUt7qgw",
        duration: "25:10",
        content: `
### Computer Vision 101
In this lesson, we will use the MNIST dataset to build a simple Convolutional Neural Network (CNN) that can recognize handwritten digits.

#### What is a Convolution?
A convolution is a mathematical operation that slides a filter (kernel) over the input image to extract features like edges, textures, and shapes.

#### Pooling Layers
Pooling layers reduce the spatial dimensions of the image representation, reducing the number of parameters and computational complexity.
`
      },
      {
        title: "5. Ethics in Artificial Intelligence",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/_zHhCd3XL1g",
        duration: "18:20",
        content: `
### The Responsibility of AI Engineers
As AI becomes more powerful, it is crucial to understand the ethical implications of the models we build.

#### Algorithmic Bias
Models learn from data, and if the data is biased, the model will be biased. We will look at historical examples of AI failures in hiring algorithms and facial recognition.

#### Privacy & Security
How do we protect user data when training massive models? We will discuss techniques like Federated Learning and Differential Privacy.
`
      }
    ]
  },
  {
    id: 2,
    title: 'Advanced React & Next.js Patterns',
    level: 'Advanced',
    duration: '10 Weeks',
    students: '8.2k',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    tag: 'Web Development',
    price: 79.99,
    rating: 4.9,
    instructor: {
      name: 'Sarah Drasner',
      role: 'Senior Staff Engineer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    },
    description: 'Take your React skills to the next level. Learn enterprise-grade patterns, Server-Side Rendering (SSR) with Next.js, advanced state management, and performance optimization techniques for large-scale applications.',
    prerequisites: ['Solid understanding of React hooks', 'JavaScript ES6+', 'Basic understanding of routing'],
    syllabus: [
      { week: 1, title: 'Advanced Hooks and Custom Hooks' },
      { week: 2, title: 'React Context API and State Machines' },
      { week: 3, title: 'Introduction to Next.js App Router' },
      { week: 4, title: 'Server Components vs Client Components' },
      { week: 5, title: 'Data Fetching and Caching Strategies' }
    ],
    demoLessons: [
      {
        title: "1. Understanding Server Components in Next.js 14",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/_w0Ibi4JCQA",
        duration: "14:20",
        content: `
### The Paradigm Shift
Next.js App Router introduces React Server Components (RSC). By default, all components inside the \`app\` directory are Server Components.

#### Why Server Components?
1. **Zero Bundle Size**: Server components never send their JavaScript to the client. This means you can use heavy libraries without bloating the user's browser.
2. **Direct Backend Access**: You can securely query your database directly from the component.
`
      },
      {
        title: "2. Building a Custom useDebounce Hook",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/cjIswDCKgu0",
        duration: "12:15",
        content: `
### Managing Rapid State Changes
When building search inputs, you don't want to query the API on every single keystroke. A \`useDebounce\` hook delays the processing of the state change until the user stops typing.

In this lesson, we build a robust, type-safe custom hook using \`useEffect\` and \`setTimeout\`.
`
      },
      {
        title: "3. Advanced State Machines with XState",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/_0TeA02PusA",
        duration: "22:40",
        content: `
### Beyond useState
Complex UI logic with multiple overlapping booleans (\`isLoading\`, \`isError\`, \`isSuccess\`) often leads to impossible states. State Machines solve this.

#### Implementing XState
We will integrate XState into a React application to manage a multi-step checkout flow, guaranteeing that users cannot jump from the cart directly to the confirmation screen without paying.
`
      },
      {
        title: "4. Data Fetching Strategies in App Router",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/V_C0Xz_h1nU",
        duration: "18:55",
        content: `
### Fetching on the Server
Forget \`useEffect\` and Axios. In the App Router, we fetch data directly inside asynchronous server components using the native fetch API.

#### Caching and Revalidation
Next.js extends the fetch API to include caching controls. Learn how to use \`force-cache\`, \`no-store\`, and Incremental Static Regeneration (ISR) using \`revalidate: 60\`.
`
      },
      {
        title: "5. Performance Profiling and Optimization",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/0yzoAbrjV6k",
        duration: "26:10",
        content: `
### Making it Fast
Learn how to use the React Profiler to identify render bottlenecks.

#### useMemo and useCallback
We dive deep into referential equality and when it makes sense to memorize computationally expensive functions or component trees using \`React.memo\`.
`
      }
    ]
  },
  {
    id: 3,
    title: 'Machine Learning for Data Science',
    level: 'Intermediate',
    duration: '12 Weeks',
    students: '15.1k',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
    tag: 'Data Science',
    price: 89.99,
    rating: 4.7,
    instructor: {
      name: 'Andrew Ng',
      role: 'Chief Data Scientist',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    },
    description: 'A comprehensive guide to applying Machine Learning to real-world datasets. Master data preprocessing, feature engineering, model selection, and hyperparameter tuning using scikit-learn and pandas.',
    prerequisites: ['Python programming', 'Statistics basics'],
    syllabus: [
      { week: 1, title: 'Data Wrangling with Pandas' },
      { week: 2, title: 'Exploratory Data Analysis' },
      { week: 3, title: 'Supervised Learning Algorithms' },
      { week: 4, title: 'Unsupervised Learning (Clustering)' },
      { week: 5, title: 'Dimensionality Reduction (PCA)' }
    ],
    demoLessons: [
      {
        title: "1. Data Wrangling with Pandas",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/ZyhVh-qRZPA",
        duration: "20:00",
        content: `
### Pandas: The Data Scientist's Best Friend
Learn how to load, clean, and manipulate massive datasets using Python's Pandas library. We cover DataFrames, Series, handling missing values (\`dropna\`, \`fillna\`), and complex group-by operations.
`
      },
      {
        title: "2. Exploratory Data Analysis (EDA)",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/-ROpuig5CG8",
        duration: "25:15",
        content: `
### Visualizing Your Data
Before building any models, you must understand your data. We use Matplotlib and Seaborn to plot distributions, identify outliers using boxplots, and discover correlations using heatmaps.
`
      },
      {
        title: "3. Introduction to Scikit-Learn",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/0B5eIE_1vpU",
        duration: "18:45",
        content: `
### The ML Standard Library
An overview of the Scikit-Learn API. Learn the \`fit()\` and \`predict()\` paradigm, and how to construct data pipelines to prevent data leakage during cross-validation.
`
      },
      {
        title: "4. Decision Trees & Random Forests",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/J4Wdy0Wc_xQ",
        duration: "30:20",
        content: `
### Ensemble Learning
Understand how Decision Trees split data based on Gini impurity or Information Gain. Then, learn how Random Forests combine hundreds of decision trees to create a robust, highly accurate model immune to overfitting.
`
      },
      {
        title: "5. Hyperparameter Tuning",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/HdlDYng8gGQ",
        duration: "22:10",
        content: `
### Optimizing Your Models
GridSearchCV and RandomizedSearchCV are essential tools for finding the optimal parameters (like tree depth or learning rate) for your models.
`
      }
    ]
  },
  {
    id: 4,
    title: 'UI/UX Design Masterclass',
    level: 'All Levels',
    duration: '6 Weeks',
    students: '22.4k',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    tag: 'Design',
    price: 59.99,
    rating: 4.9,
    instructor: {
      name: 'Julie Zhuo',
      role: 'VP of Product Design',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    description: 'Learn how to design beautiful, user-centric interfaces. This masterclass covers color theory, typography, wireframing, prototyping in Figma, and conducting user research to build products people love.',
    prerequisites: ['No prior experience required', 'Access to Figma (free)'],
    syllabus: [
      { week: 1, title: 'Design Principles & Psychology' },
      { week: 2, title: 'Mastering Figma Basics' },
      { week: 3, title: 'Wireframing and User Flows' },
      { week: 4, title: 'Typography and Color Theory' },
      { week: 5, title: 'High-Fidelity Prototyping' }
    ],
    demoLessons: [
      {
        title: "1. Design Principles & Psychology",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/9qJ51NbsuDI",
        duration: "16:45",
        content: `
### Why Design Matters
Understand Gestalt principles, Hick's Law, and Fitts's Law. These psychological principles dictate how humans interact with interfaces and will serve as the foundation for your design decisions.
`
      },
      {
        title: "2. Setting up your Figma Workspace",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/jk1T0CdLxwU",
        duration: "14:20",
        content: `
### Intro to Figma
Learn the basics of the Figma interface: frames, groups, shapes, and constraints. We will set up an auto-layout component for a responsive button.
`
      },
      {
        title: "3. Creating a Design System",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/1x_LpED3zGE",
        duration: "25:30",
        content: `
### Consistency is Key
Learn how to define color variables, typography scales, and component libraries so that your designs remain consistent across hundreds of screens.
`
      },
      {
        title: "4. Prototyping and Micro-interactions",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/nI0Iomf12p0",
        duration: "19:15",
        content: `
### Bringing Designs to Life
Connect your frames together to create a clickable prototype. Learn how to use Smart Animate to create smooth, delightful transitions between states.
`
      },
      {
        title: "5. Conducting User Research",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/XoZ3-6l18k0",
        duration: "21:05",
        content: `
### You are NOT the User
Learn how to conduct unmoderated usability tests, write non-leading questions for user interviews, and synthesize feedback into actionable design improvements.
`
      }
    ]
  },
  {
    id: 5,
    title: 'Full-Stack Web Development Bootcamp',
    level: 'Beginner',
    duration: '16 Weeks',
    students: '45.8k',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    tag: 'Engineering',
    price: 99.99,
    rating: 4.6,
    instructor: {
      name: 'Colt Steele',
      role: 'Lead Web Instructor',
      avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&q=80'
    },
    description: 'From zero to full-stack hero. Learn HTML, CSS, JavaScript, Node.js, Express, and MongoDB. Build robust backend APIs and connect them to modern frontends in this intensive 16-week bootcamp.',
    prerequisites: ['Basic computer literacy', 'Passion for building things'],
    syllabus: [
      { week: 1, title: 'HTML5 & CSS3 Basics' },
      { week: 2, title: 'Responsive Design & Tailwind CSS' },
      { week: 3, title: 'JavaScript Fundamentals' },
      { week: 4, title: 'Node.js & Express.js' },
      { week: 5, title: 'Databases with MongoDB' }
    ],
    demoLessons: [
      {
        title: "1. The DOM and Event Listeners",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/y17RuWUpcgM",
        duration: "22:15",
        content: `
### Interactive Web Pages
Learn how Javascript interacts with the Document Object Model (DOM). We will build a simple interactive todo list purely using vanilla JS and event listeners.
`
      },
      {
        title: "2. Asynchronous JavaScript",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/V_Kr9OSfDeU",
        duration: "28:40",
        content: `
### Callbacks, Promises, and Async/Await
JavaScript is single-threaded. Learn how it handles asynchronous operations like network requests using the Event Loop, Promises, and the modern async/await syntax.
`
      },
      {
        title: "3. Building an API with Express.js",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE",
        duration: "35:00",
        content: `
### Your First Backend
Learn how to initialize a Node.js project, install Express, and create routes that respond to GET, POST, PUT, and DELETE HTTP requests.
`
      },
      {
        title: "4. Connecting to MongoDB with Mongoose",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/DZBGEVgL2eE",
        duration: "24:10",
        content: `
### Data Persistence
A backend is useless without a database. We will set up a MongoDB Atlas cluster and connect it to our Express server using the Mongoose ODM to save and retrieve data.
`
      },
      {
        title: "5. JWT Authentication",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/mbsmsi7l3r4",
        duration: "31:25",
        content: `
### Securing your Application
Learn how to hash passwords securely using bcrypt, and issue JSON Web Tokens (JWTs) so users can securely access protected API routes.
`
      }
    ]
  },
  {
    id: 6,
    title: 'Cybersecurity Ethical Hacking',
    level: 'Intermediate',
    duration: '10 Weeks',
    students: '9.3k',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    tag: 'Security',
    price: 89.99,
    rating: 4.8,
    instructor: {
      name: 'Kevin Mitnick',
      role: 'Senior Security Consultant',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    description: 'Learn to think like a hacker to secure your systems. Understand network vulnerabilities, penetration testing, cryptography, and secure coding practices to defend against modern cyber threats.',
    prerequisites: ['Basic networking knowledge', 'Familiarity with Linux command line'],
    syllabus: [
      { week: 1, title: 'Introduction to Ethical Hacking' },
      { week: 2, title: 'Network Scanning and Enumeration' },
      { week: 3, title: 'Vulnerability Assessment' },
      { week: 4, title: 'System Hacking and Privilege Escalation' },
      { week: 5, title: 'Web Application Security' }
    ],
    demoLessons: [
      {
        title: "1. The Linux Command Line",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/V1y-mbWM3B8",
        duration: "18:30",
        content: `
### Hacker's Environment
Master the Linux terminal. We cover essential commands, file permissions, grep, piping, and bash scripting necessary for navigating Kali Linux.
`
      },
      {
        title: "2. Network Reconnaissance with Nmap",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/4t4kWk-2P2Q",
        duration: "26:15",
        content: `
### Mapping the Attack Surface
Learn how to use Nmap to discover live hosts, open ports, and running services on a target network.
`
      },
      {
        title: "3. Exploiting SQL Injection",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/ciNHn38EyRc",
        duration: "33:45",
        content: `
### Web App Vulnerabilities
Understand how SQL Injection works by intentionally exploiting a vulnerable web application to bypass authentication and dump the database contents.
`
      },
      {
        title: "4. Privilege Escalation Techniques",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/c-13eYm1yqA",
        duration: "29:00",
        content: `
### From User to Root
Getting a shell is only step one. Learn how to identify misconfigurations and kernel vulnerabilities to escalate your privileges to root/administrator.
`
      },
      {
        title: "5. Cryptography Basics",
        type: "video",
        videoUrl: "https://www.youtube.com/embed/jhXCTbFnK8o",
        duration: "21:10",
        content: `
### Keeping Data Safe
An introduction to symmetric and asymmetric encryption, hashing algorithms, and how to use tools like GPG and OpenSSL.
`
      }
    ]
  }
];
