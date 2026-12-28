// Central website data. Edit these arrays to update the website automatically.
// No build step or dependencies are required.
window.ACADEMIC = {

    // 1. PUBLICATIONS — displayed on the homepage, publications page and CV.
    publications: [
        {
            year: 2026,
            title: "A Systematic Evaluation of Prompt Engineering Strategies for AI Chatbots in Introductory Programming Education",
            authors: "Owen Garcia, Mason Wallace and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2026",
            area: "AI & Computing Education"
        },

        {
            year: 2026,
            title: "On Brain-To-Text Translation: The Ability to Predict Text from EEG Data",
            authors: "Conner Petty and Ridwan Rashid Noel",
            venue: "International Journal of Advances in Electronics and Computer Science (IJAECS) 2025 (Volume 12, Issue 12)",
            area: "Applied Machine Learning"
        },

        {
            year: 2025,
            title: "Comparative Analysis of AI Chatbots for Computer Program Generation",
            authors: "Lauren Shofner and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2025",
            area: "AI & Computing Education"
        },

        {
            year: 2024,
            title: "Identifying Bias in AI Image Generation",
            authors: "Lauren Shofner and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2024",
            area: "AI & Computing Education"
        },

        {
            year: 2024,
            title: "Human-AI Interaction (HAII): Analyzing AI’s Impact on the Students at a Small Liberal Arts College",
            authors: "Christopher D. Deets, William J. Follis, Valen R. Poyner and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2024",
            area: "AI & Computing Education"
        },

        {
            year: 2023,
            title: "Detecting Fake News Using Machine Learning Based Approaches",
            authors: "Ty Edwards and Ridwan Rashid Noel",
            venue: "International Conference on Information and Computer Technologies (ICICT) 2023 · Best Presentation Award",
            area: "Applied Machine Learning"
        },

        {
            year: 2023,
            title: "Exploring the Performances and Language Generation Capabilities of Popular Text-Based AI Chatbots and AI Detectors: A Comparative Analysis",
            authors: "Christopher D. Deets, William J. Follis, Valen R. Poyner and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2023",
            area: "AI & Computing Education"
        },

        {
            year: 2023,
            title: "Automated Inflation Forecasting Using Machine Learning Approaches",
            authors: "Ty Edwards and Ridwan Rashid Noel",
            venue: "International Conference on Engineering, Science and Technology (IConEST) 2023",
            area: "Applied Machine Learning"
        },

        {
            year: 2021,
            title: "Conservative Environmentalism? An Automated Text Analysis of National Review from 2010–2020",
            authors: "Daniel Braaten, Albert Chiu and Ridwan Rashid Noel",
            venue: "Midwest Political Science Association Annual Conference (MPSA) 2021",
            area: "Applied Machine Learning"
        },

        {
            year: 2019,
            title: "Towards Self-Managing Cloud Storage with Reinforcement Learning",
            authors: "Ridwan Rashid Noel, Rohit Mehra and Palden Lama",
            venue: "IEEE International Conference on Cloud Engineering (IC2E) 2019",
            area: "Computing Systems"
        },

        {
            year: 2017,
            title: "Taming Performance Hotspots in Cloud Storage with Dynamic Load Redistribution",
            authors: "Ridwan Rashid Noel and Palden Lama",
            venue: "IEEE International Conference on Cloud Computing (CLOUD) 2017 · Best Paper Award",
            area: "Computing Systems"
        },

        {
            year: 2013,
            title: "A Novel Approach for Constructing Emulator for Microsoft Kinect XBOX 360 Sensor in the .NET Platform",
            authors: "Raihanul Islam, Sazzadur Rahaman, Rakibul Hasan, Ridwan Rashid Noel, Asif Salekin and Hasan Shahid Ferdous",
            venue: "International Conference on Intelligent Systems, Modelling and Simulation (ISMS) 2013",
            area: "Other"
        },

        {
            year: 2012,
            title: "Maximal Path Based Conflict Resolution Approach in Multiple Homologous Gene List Alignment",
            authors: "Ridwan Rashid Noel, Rakibul Hasan and M. Sohel Rahman",
            venue: "International Conference on Computer and Information Technology (ICCIT) 2012",
            area: "Other"
        },

        {
            year: 2011,
            title: "A Natural User Interface Classroom Based on Kinect",
            authors: "Ridwan Rashid Noel, Asif Salekin, Raihanul Islam, Sazzadur Rahaman, Rakibul Hasan and Hasan Shahid Ferdous",
            venue: "IEEE Learning Technology Newsletter, Vol. 13, Issue 4",
            area: "Other"
        }
    ],

    // 2. RESEARCH PROJECTS — array order controls the project list. IDs link to project.html; featured controls homepage selection.
    projects: [
        {
            id: "rag-education",
            title: "Retrieval-Augmented Generation for Programming Education",
            area: "Generative AI",
            kind: "Undergraduate research",
            summary: "Developing a retrieval-augmented AI chatbot that uses course-specific learning materials to generate relevant, accurate, and grounded responses to student questions in programming education.",
            detail: "This summer 2026 project explores whether retrieval-augmented generation can improve the quality and grounding of AI-generated responses in an educational setting. The prototype uses course documents as its knowledge base and compares retrieval-grounded responses against a general AI approach.",
            contributors: "Cesar Valero, Nathan Weitman, Ridwan Rashid Noel",
            focus: "Retrieval quality, response correctness, completeness, and grounding.",
            featured: true
        },

        {
            id: "prompt-engineering",
            title: "Prompt Engineering for AI-Assisted Programming Education",
            area: "Generative AI",
            kind: "Undergraduate research",
            summary: "Systematically evaluating prompt engineering strategies to understand how different prompting approaches influence the quality and educational usefulness of AI chatbot responses in introductory programming courses.",
            detail: "This summer 2026 research investigates how prompt engineering strategies affect AI chatbot responses for introductory programming education.",
            contributors: "Owen Garcia, Mason Wallace and Ridwan Rashid Noel",
            focus: "Prompt engineering, large language models, and computing education.",
            related: "A Systematic Evaluation of Prompt Engineering Strategies for AI Chatbots in Introductory Programming Education",
            featured: true
        },

        {
            id: "eeg-text",
            title: "Brain-to-Text Translation from EEG Data",
            area: "Applied ML",
            kind: "Student research",
            summary: "Investigating the feasibility of translating EEG signals into text using convolutional neural networks and attention mechanisms, without relying on pretrained models for neural language prediction.",
            detail: "The project investigates brain-to-text translation using EEG data with end-to-end convolutional neural network and attention models. It explores the feasibility of learning mappings from neural signals without relying on pretrained models.",
            contributors: "Conner Petty · supervised by Ridwan Rashid Noel",
            focus: "EEG signal processing, sequence modeling, and neural language prediction.",
            featured: true
        },

        {
            id: "code-generation",
            title: "Comparative Evaluation of AI Chatbots for Code Generation",
            area: "Generative AI",
            kind: "Research",
            summary: "Evaluating AI chatbots for computer program generation, with an emphasis on code reliability, practical usability, and the limitations of AI-generated solutions for complex and security-sensitive programming tasks.",
            detail: "This research evaluates AI-generated code to assess how effectively AI chatbots handle programming tasks, with attention to reliability, ease of use, and the risks of relying on generated code for complex or security-sensitive problems.",
            contributors: "Lauren Shofner and Ridwan Rashid Noel",
            focus: "Code generation, evaluation, and responsible use.",
            related: "Comparative Analysis of AI Chatbots for Computer Program Generation",
            featured: true
        },

        {
            id: "image-bias",
            title: "Bias and Fairness in AI Image Generation",
            area: "Responsible AI & Education",
            kind: "Research",
            summary: "Investigating bias and representation in AI-generated images through comparative evaluation of image generation platforms, examining how different prompting conditions influence the characteristics of generated content.",
            detail: "The project examines bias in AI-generated images by evaluating several image-generation services with varied prompts. It highlights differences among platforms and motivates more systematic approaches to evaluating bias.",
            contributors: "Lauren Shofner and Ridwan Rashid Noel",
            focus: "Fairness, representation, and AI evaluation.",
            related: "Identifying Bias in AI Image Generation",
            featured: true
        },

        {
            id: "tunesage",
            title: "TuneSage: An NLP-Based Music Recommendation Chatbot",
            area: "Applied ML",
            kind: "Undergraduate research",
            summary: "Developing a rule-based conversational application that uses natural language processing and user preferences to recommend songs and albums across different musical genres and decades.",
            detail: "This summer 2024 project developed a Python chatbot that recommends songs or albums by genre and decade. It uses rule-based natural language processing, NLTK tokenization, regular expressions, spelling correction, Selenium web scraping, JSON data, and a Tkinter graphical interface. Funding: NSF IUSE: HSI Award #1953561, TLU VPAA Summer Research Fund, and TLU academic department support.",
            contributors: "Kolby Kinkade · supervised by Ridwan Rashid Noel",
            focus: "Rule-based NLP, recommendation systems, and conversational interfaces.",
			featured: true
        },
		
		{
            id: "ai-quiz-generators",
            title: "Comparative Evaluation of AI-Powered Quiz Generators",
            area: "Responsible AI & Education",
            kind: "Undergraduate research",
            summary: "Evaluating AI-powered quiz generation platforms based on accuracy, usability, relevance, and assessment management capabilities to identify effective educational tools for both students and instructors.",
            detail: "This summer 2024 project evaluated Monic.ai, Quizgecko, Fillout, Revisely, and Testportal based on usability, accuracy, relevance, interface, error handling, and score management. The study identified Quizgecko as particularly suitable for students and Testportal as useful for teachers managing assessments. Funding: NSF IUSE: HSI Award #1953561, TLU VPAA Summer Research Fund, and TLU academic department support.",
            contributors: "Alexa Martin · supervised by Ridwan Rashid Noel",
            focus: "AI in education, automated quiz generation, and educational tool evaluation."            
        },

        {
            id: "image-classification",
            title: "AI-Powered Image Classification and Object Detection",
            area: "Applied ML",
            kind: "Undergraduate research",
            summary: "Developing an integrated image analysis application and comparing cloud-based AI services with pretrained machine learning models for image classification and object detection tasks.",
            detail: "This summer 2024 project integrated AWS Rekognition, Google Cloud Vision API, PyTorch Transformers, Inception v3, ResNet v2, and EfficientDet into a graphical image analysis application. Experimental comparisons identified AWS Rekognition as the strongest overall option among the evaluated solutions, with PyTorch Transformers as a viable no-cost alternative. Funding: NSF IUSE: HSI Award #1953561, TLU VPAA Summer Research Fund, and TLU academic department support.",
            contributors: "James LaLonde · supervised by Ridwan Rashid Noel",
            focus: "Computer vision, image classification, object detection, and cloud AI services."
        },

        {
            id: "human-ai",
            title: "Human–AI Interaction in Liberal Arts Education",
            area: "Responsible AI & Education",
            kind: "Undergraduate research",
            summary: "Investigating the influence of artificial intelligence on students’ academic and non-academic experiences at a liberal arts college, alongside comparisons of human perspectives and AI-generated responses.",
            detail: "This study investigates AI use in students’ academic and non-academic lives and compares AI chatbot responses with human perspectives on contemporary issues.",
            contributors: "Christopher D. Deets, William J. Follis, Valen R. Poyner and Ridwan Rashid Noel",
            focus: "Human–AI interaction and higher education.",
            related: "Human-AI Interaction (HAII): Analyzing AI’s Impact on the Students at a Small Liberal Arts College"
        },

        {
            id: "chatbot-detectors",
            title: "Comparative Evaluation of AI Chatbots and Detectors",
            area: "Responsible AI & Education",
            kind: "Undergraduate research",
            summary: "Comparing the language generation capabilities of popular AI chatbots and evaluating the performance of AI detection tools to better understand their reliability and practical limitations.",
            detail: "A comparative study of popular text-based AI chatbots, including ChatGPT, Google Gemini, and Microsoft Copilot, and the performance of AI detection tools.",
            contributors: "Christopher D. Deets, William J. Follis, Valen R. Poyner and Ridwan Rashid Noel",
            focus: "AI reliability, benchmarking, and detection.",
            related: "Exploring the Performances and Language Generation Capabilities of Popular Text-Based AI Chatbots and AI Detectors: A Comparative Analysis"
        },

        {
            id: "fake-news",
            title: "Fake News Detection Using Machine Learning",
            area: "Applied ML",
            kind: "Undergraduate research",
            summary: "Investigating machine learning approaches for automated fake news detection by comparing the performance of classification algorithms in identifying and distinguishing misleading information within textual content.",
            detail: "The research evaluates multiple machine learning algorithms for classifying fake news and compares their performance on the detection task.",
            contributors: "Ty Edwards and Ridwan Rashid Noel",
            focus: "Text classification and model evaluation.",
            related: "Detecting Fake News Using Machine Learning Based Approaches"
        },

        {
            id: "inflation",
            title: "Automated Inflation Forecasting Using Machine Learning",
            area: "Applied ML",
            kind: "Undergraduate research",
            summary: "Exploring machine learning approaches to automate inflation forecasting, with an emphasis on applying predictive modeling techniques to the problem of estimating future inflation trends.",
            detail: "This research investigates the use of machine learning approaches to automate inflation forecasting.",
            contributors: "Ty Edwards and Ridwan Rashid Noel",
            focus: "Predictive modeling and forecasting.",
            related: "Automated Inflation Forecasting Using Machine Learning Approaches"
        },

        {
            id: "text-analysis",
            title: "Automated Text Analysis of Conservative Environmentalism",
            area: "Applied ML",
            kind: "Research",
            summary: "Applying automated text analysis techniques to examine conservative environmentalism through a decade of National Review publications, supporting interdisciplinary research in computational social science and political discourse.",
            detail: "An interdisciplinary project developing an automated text analysis approach to study conservative environmentalism using issues of National Review from 2010 to 2020.",
            contributors: "Daniel Braaten, Albert Chiu and Ridwan Rashid Noel",
            focus: "Text analysis and computational social science.",
            related: "Conservative Environmentalism? An Automated Text Analysis of National Review from 2010–2020"
        },

        {
            id: "covid-modeling",
            title: "COVID-19 Spread Modeling and Infection Estimation",
            area: "Applied ML",
            kind: "Research",
            summary: "Applying data-driven modeling techniques to investigate the spread of COVID-19 across multiple countries and estimate infection rates during the first year of the global pandemic.",
            detail: "This project modeled the spread of COVID-19 across several countries and estimated infection rates during 2020.",
            focus: "Data-driven modeling and estimation."
        },

        {
            id: "adaptive-storage",
            title: "Adaptive Resource Management for Cloud Storage",
            area: "Intelligent Systems",
            kind: "Prior research",
            summary: "Investigating machine learning and reinforcement learning techniques for dynamically managing cloud storage resources in response to changing workloads and background tasks to improve system performance.",
            detail: "This earlier research explored improving cloud storage performance through adaptive resource management that responds to incoming workloads and background tasks, including reinforcement learning approaches.",
            contributors: "Ridwan Rashid Noel, Rohit Mehra and Palden Lama",
            focus: "Reinforcement learning, storage systems, workload adaptation.",
            related: "Towards Self-Managing Cloud Storage with Reinforcement Learning"
        },

        {
            id: "cloud-hotspots",
            title: "Dynamic Load Redistribution in Cloud Storage",
            area: "Intelligent Systems",
            kind: "Prior research",
            summary: "Investigating dynamic load redistribution techniques to mitigate performance hotspots in multi-tenant cloud storage systems, addressing workload interference and challenges associated with heterogeneous storage hardware.",
            detail: "This earlier work investigated dynamic load redistribution as a way to tame performance hotspots in multi-tenant cloud object storage systems.",
            contributors: "Ridwan Rashid Noel and Palden Lama",
            focus: "Cloud performance, dynamic load redistribution, and multi-tenancy.",
            related: "Taming Performance Hotspots in Cloud Storage with Dynamic Load Redistribution"
        },

        {
            id: "ceph-mapreduce",
            title: "Efficient MapReduce Computation in Distributed Storage",
            area: "Intelligent Systems",
            kind: "Prior research",
            summary: "Exploring techniques to minimize data movement during storage device reweighting in Ceph, reducing interference with MapReduce applications and improving the efficiency of distributed computation.",
            detail: "This earlier research explored minimizing data movement in Ceph during Object Storage Device reweighting to reduce interference with MapReduce applications.",
            focus: "Distributed storage and efficient computation."
        }
    ],

    // 3. COURSES — displayed on teaching and CV pages.
    courses: [
        ["CSCI 136","Introduction to C Programming"],

        ["CSCI 249","Object-Oriented Design & Methodology"],

        ["CSCI 270","Introduction to Computer Science"],

        ["CSCI 334","Database Design"],

        ["CSCI 337","Data Structures & Algorithms"],

        ["CSCI 371","Web Programming & Applications"],

        ["CSCI 379","Cloud Computing"],

        ["CSCI 379","Machine Learning"],

        ["CSCI 434","Software Engineering & Professional Practice"],

        ["CSCI 437","Senior Seminar & Research Project"],

        ["STAT 374","Statistics I"]
    ]
};
