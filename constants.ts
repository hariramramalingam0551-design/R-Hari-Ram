
// This file contains the core knowledge base and system instructions for the AI assistant.

/**
 * A comprehensive, structured object containing all known information about the school.
 * This serves as the single source of truth for the AI model.
 */
export const SCHOOL_INFO = {
  "officialName": "M.S. Dhoni Global School, Hosur (MSDGS)",
  "establishmentYear": 2010,
  "managingTrust": "Shree Sharada Educational Trust",
  "founder": {
    "name": "Mr. R. Chandrasekar",
    "background": "A businessman with over 25 years of experience, visionary, and the President of the Young Entrepreneur School, Hosur. He holds a Bachelor of Engineering from Madras University where he was a state rank holder.",
    "philosophy": "Encapsulated in the motto: 'Like, Love, Learn'. Believes genuine learning occurs when students develop an intrinsic liking and love for the subject matter, transforming challenges into welcomed opportunities for growth. His leadership emphasizes practical education, encouraging students to build self-confidence through art forms and teaching them the importance of agriculture and entrepreneurial skills. He is a strong advocate for sports as a means to teach discipline and sportsmanship."
  },
  "governance": {
    "type": "Co-Ed institution",
    "affiliation": "Central Board of Secondary Education (CBSE). The core curriculum is augmented with components from the International Baccalaureate (IB) and Cambridge programs to foster inquiry-based learning and prepare students for international universities.",
    "leadershipTeam": [
      { "name": "Mr. R. Chandrasekar", "role": "Chairman" },
      { "name": "Mrs. C. Bhuvaneswari", "role": "Chairperson", "background": "Bachelor's degree in Education, focuses meticulously on academics, curriculum design, and extracurricular activities." },
      { "name": "Mr. Vineeth Chandrasekar", "role": "Director", "background": "B.Tech, MS from University of Texas at Dallas, Certificate in School Management from Harvard Business School. He is a certified Microsoft Innovative Educator (MIEE) and a former state-level basketball player, bridging the school's focus on technology and sports." },
      { "name": "Ms. Nikitha Chandrasekar", "role": "Director", "background": "BE in Computer Science, focuses on streamlining logistical and procedural elements of management." }
    ]
  },
  "campus": {
    "totalArea": "14042.59 Sq. Metres",
    "address": "No.606/2A, 2B Maruthi Green fields, Kasavugatta Village, Hosur - 635109",
    "locationStrategy": "Strategically positioned in the industrial and residential belt of Hosur, near Karnataka. This allows MSDGS to serve a rapidly urbanizing population by offering a premium, 'value-for-money' alternative to higher-cost schools in major metropolitan areas like Bengaluru.",
    "designPhilosophy": "Employs Biophilic Design principles, integrating natural elements like ample sunlight, natural air circulation, and living plants into its 'Da Vinci Classroom studios' to reduce cognitive load and create a calming, effective learning environment."
  },
  "academicArchitecture": {
    "title": "The Four-Tiered Student Journey (Nursery to XII)",
    "goal": "A 360-degree child development environment utilizing technological advancements to cultivate future leaders.",
    "tiers": [
      { "name": "Discoverers", "gradeRange": "Nursery - UKG", "focus": "Foundational growth, core values, and understanding the world through contemporary experiential learning." },
      { "name": "Explorers", "gradeRange": "Grade I - V", "focus": "Transition to formalized learning using tech-classrooms and interactive courses to explore diverse subjects." },
      { "name": "Innovators", "gradeRange": "Grade VI - VIII", "focus": "Preparing middle schoolers for complexity with national and international opportunities to showcase talent, such as the past Space School Program at NASA, USA." },
      { "name": "Wizards", "gradeRange": "Grade IX - XII", "focus": "Training responsible and confident individuals with demanding, tech-aided coursework equivalent to global standards, including integrated preparation for competitive exams." }
    ],
    "bookPublishers": { "KG_to_2": "Collins", "3_to_8": "Pearson", "9_to_12": "NCERT" },
    "experientialLearningFocus": "The curriculum integrates practical life skills and non-traditional subjects. A key example is agricultural education, where students learn gardening and perform hands-on experiments, grounding scientific concepts in real-world applications.",
    "curriculumNotes": {
      "literaryIntegration": "The curriculum integrates major literary figures. For instance, the poet William Wordsworth is featured in the English literature syllabus. His famous quote, 'Child is the father of the man,' is particularly relevant as it is often used to underscore the significance of early childhood development, aligning perfectly with the school's foundational principles and educational philosophy."
    }
  },
  "leaderInMeProgram": {
    "title": "The Leader in Me (LiM) Program",
    "description": "An evidence-based, whole-school transformation process that teaches 21st-century leadership and life skills, creating a culture of student empowerment. It is based on the principles of 'The 7 Habits of Highly Effective People' by Stephen Covey.",
    "relevance": "The program aligns directly with the school's core mission and MS Dhoni's qualities of leadership, perseverance, and excellence. It is considered an essential part of the unique educational model, far surpassing a typical extracurricular activity, and serves as a launchpad for leaders of tomorrow.",
    "keyFocusAreas": [
      {
        "area": "Leadership and Character Building",
        "details": "Aims to instill values like integrity, empathy, perseverance, effective communication, and strategic decision-making. The curriculum includes leadership programs and character education workshops."
      },
      {
        "area": "Holistic Development",
        "details": "Designed for 360-degree child development, nurturing emotional, social, and physical growth. LiM fosters a strong sense of belonging and builds social-emotional skills."
      },
      {
        "area": "Student Empowerment",
        "details": "Centered on the belief that 'every child has genius' and the potential to be a leader. It empowers students to take ownership of their learning, set goals, and work collaboratively."
      },
      {
        "area": "Life Skills and Critical Thinking",
        "details": "Emphasizes developing skills such as critical thinking, problem-solving, and teamwork, which are continuously reinforced through the habits taught in the LiM program."
      }
    ]
  },
  "wordsWorthLanguageLab": {
    "title": "Words Worth Language Lab Integration",
    "description": "A blended learning program combining instructor-led classes with computer-based training sessions and AI-driven feedback.",
    "coreSkillsFocus": {
      "listening": "Rich audio-visual content and real-life scenarios.",
      "speaking": "Encouraged via recording and comparison tools, helping to overcome hesitation and fear of public speaking.",
      "reading": "Supported by an immersive digital library with built-in audio.",
      "writing": "Reinforced through integrated exercises."
    },
    "aiFeatures": [
      {
        "feature": "Instant Audio Feedback",
        "details": "AI-driven feedback on pronunciation and fluency, acting as a personalized coach for each student."
      },
      {
        "feature": "Automated Assessment",
        "details": "Teachers receive real-time, data-backed insights on student performance without manual tracking."
      }
    ],
    "curriculumAndContent": {
      "alignment": "Aligned with Common European Framework of Reference (CEFR) standards, covering levels from Pre A1 to C2.",
      "resources": "500+ content-rich lessons covering real-world topics, 4,000+ vocabulary words, and 150+ digital books.",
      "methodology": "Content is delivered through 35 distinct learning styles and over 10,000 practice exercises."
    },
    "educationalGoals": [
      {
        "goal": "Communication Confidence",
        "details": "Provides a safe, non-judgmental environment to help students overcome 'mother tongue influence' (MTI)."
      },
      {
        "goal": "Global Readiness",
        "details": "Aligns language skills with international standards, preparing students for global competitive exams and higher education."
      },
      {
        "goal": "21st-Century Skill Development",
        "details": "Embeds technology into the core learning process, aligning with the school's overall tech-first approach."
      }
    ]
  },
  "technologicalEdge": {
    "title": "The Microsoft Showcase School Model",
    "status": "Consistently nominated as a Microsoft Showcase School for four consecutive years, one of the first Microsoft-enabled campuses in India.",
    "facultyQualification": "100% of teaching staff are certified Microsoft Innovative Educators (MIEE), undergoing rigorous training to ensure high standards of modern pedagogical delivery and technology integration.",
    "hybridLearningModel": "The school has a robust hybrid learning structure and a dedicated Hybrid Learning Node classroom to connect with other schools nationwide for large-scale collaborative projects.",
    "specializedLabsAndPartnerships": [
        { "name": "Digi Edu-Tech Labs", "details": "Advanced labs for Artificial Intelligence, Virtual Reality (VR), Augmented Reality (AR), and Mixed Reality (MR)." },
        { "name": "Robotics & Innovation Lab", "partner": "LEGO, USA", "recognition": "Approval from the Government of India for establishing an Atal Tinkering Lab (ATL)." },
        { "name": "Language Learning", "partner": "Instrucko", "details": "A three-year partnership for one-to-one language learning in English, French, and Spanish, using an Oxford-vetted, storytelling-based curriculum." }
    ]
  },
  "artsAndHolisticDevelopment": {
    "performingArtsPartnerships": [
        { "art": "Dance", "partner": "Madhuri Dixit's dance academy", "details": "Providing a credible platform for diverse dance forms from traditional Bharatanatyam to modern Hip-Hop." },
        { "art": "Music", "partner": "Furtados School of Music", "details": "A collaboration with a renowned 150-year-old music company for comprehensive musical education." }
    ],
    "creativeAndIntellectualOutput": "The school actively fosters creativity, having successfully published 50 young authors whose books are available for purchase on major platforms like Amazon and Flipkart."
  },
  "sportsEcosystem": {
    "academyName": "MS Dhoni Sports Academy",
    "philosophy": "Sportsmanship is a cornerstone of personality development, with a mandatory 120 minutes of physical activity daily.",
    "programStructure": "A dual framework: an In-School Sports Program and an After School Sports Program, with professional guidance including dietary planning.",
    "elitePartnerships": [
      { "sport": "Cricket", "partner": "Chennai Super Kings (CSK) Academy", "description": "Expert coaching from professionals associated with one of the most successful IPL franchises." },
      { "sport": "Football", "partner": "La Liga (Spain) and Bhaichung Bhutia Football School (BBFS)", "description": "A dual-partner strategy offering both high-brand-value international exposure and a structured grassroots development pathway. BBFS also has an alliance with Southampton FC (UK)." },
      { "sport": "Basketball", "partner": "NBA (New York, US)", "description": "Access to specialized coaching methodologies from the global leader in basketball." }
    ],
    "infrastructure": [
      { "facility": "Cricket Ground", "details": "A substantial 4-acre dedicated ground." },
      { "facility": "Cricket Nets", "details": "5 dedicated nets." },
      { "facility": "Football Turf", "details": "A dedicated 14,000 sq. ft turf." },
      { "facility": "Court Sports", "details": "2 Basketball Courts and 1 Tennis Court." },
      { "facility": "Multipurpose Spaces", "details": "1 Multipurpose Hall and 1 Multipurpose Open Field." }
    ]
  },
  "marketPositioning": {
    "strategy": "A 'thoughtful, value-for-money' premium school targeting aspirational middle and upper-middle classes in the Hosur region.",
    "feeStructure_2025_2026": [
      { "level": "Primary Classes (I-V)", "annualFeeINR": "65,500" },
      { "level": "Middle Classes (VI-VIII)", "annualFeeINR": "70,300" },
      { "level": "Secondary Classes (IX-X)", "annualFeeINR": "76,500" },
      { "level": "Senior Secondary (XI-XII)", "annualFeeINR": "1,17,660" }
    ],
    "financialPolicies": {
      "paymentPartner": "A strategic partnership with GrayQuest allows for fee payment in nine easy installments.",
      "refundPolicy": "Fees are non-refundable, with the sole exception of the Caution Money deposit, which is returned upon withdrawal with the original receipt.",
      "withdrawalPolicy": "Parents must provide at least one month's notice prior to the start of a quarter to avoid a charge equivalent to one month's fee."
    }
  },
  "safetyAndOperations": {
    "healthAndWellness": "A well-constructed infirmary with 8+ medical beds, a dedicated isolation corner, and an on-duty doctor. The campus is designed for post-lockdown health standards with spacious halls and regular sanitization.",
    "security": "The campus is secured 24/7 by guards and 360-degree CCTV surveillance with over 250 cameras. All support staff undergo thorough background checks.",
    "transportSafety": "Buses are GPS-enabled with speed governors and seat belts. A female staff member is mandated to accompany students on every route. A Smart-ID card system allows parents to track the bus.",
    "studentConductAndRules": "Students must adhere to a strict code of conduct, including regulations on uniform, discipline, and attendance (75% is compulsory). Mobile phones are not allowed."
  },
  "commonParentalConcerns": {
      "admissionsAndFees": {
           "inquiryType": "Application and Fee Structure",
           "details": "Parents often ask about specific deadlines and total annual costs. While annual fees are listed (65k - 1.17L), parents are advised to contact the school for specific application deadlines for the current academic year."
      },
      "dailyLogistics": {
          "inquiryType": "Daily Operations",
          "details": "Key questions include drop-off/pick-up times and bus transport. MSDGS provides GPS-enabled buses with female attendants. The school follows a standard academic schedule, but specific drop-off/pick-up times should be confirmed based on the student's grade and bus route."
      },
      "healthAndSafety": {
          "inquiryType": "Child Safety and Health",
          "details": "Major concerns are security measures and handling medical emergencies/allergies. MSDGS addresses this with 24/7 security, 360-degree CCTV, and an 8-bed infirmary with an on-duty doctor capable of handling isolation and immediate medical needs. Parents should report severe allergies during admission."
      },
      "academicWorkload": {
           "inquiryType": "Academic Structure",
           "details": "Parents ask about student-to-teacher ratios and homework. The school maintains a 'no heavy workload' policy to balance academics with extracurriculars, ensuring a low-stress environment for lower grades."
      },
      "studentSupport": {
           "inquiryType": "Support Services",
           "details": "Inquiries often cover counselors, special education, and after-school care. The 'Leader in Me' program ensures holistic emotional support, and the 'After School Sports Program' provides structured engagement post-classes."
      }
  },
  "achievementsAndAwards": [
    { "award": "EducationWorld Grand Jury Award 2022", "category": "'Best school using STEM technology'" },
    { "award": "School of Eminence Award 2022", "by": "EducationWorld" },
    { "award": "Women Empowerment Principles Leadership Award 2022-23", "by": "AsiaOne" },
    { "award": "India Book Of Records 2022", "achievement": "For 'Maximum Number Of Students Participating In A Multicultural Marathon'." }
  ],
  "stakeholderFeedback": {
    "quantitative": "Maintains a high overall rating, averaging 4.8 out of 5 based on 587 reported ratings.",
    "qualitativeStrengths": "Praised for academic delivery, well-trained and supportive faculty, innovative methods, and a healthy balance between studies and extracurricular activities with no 'heavy workload'.",
    "operationalFriction": "Consistent feedback notes a recurring issue with the 'poor behavior from the office staff' during administrative interactions, indicating a gap between the high-quality academic delivery and front-office customer service."
  },
  "competitiveExamCoachingContext": {
    "summary": "The external after-school coaching industry in India for high-stakes exams like JEE and NEET is known for creating immense psychological and financial stress. It's a multi-billion rupee market that has led to students experiencing severe academic pressure, with some studies showing coached students suffer high stress levels at rates over 10 times higher than their peers (44.45% vs 3.33%). This environment has also led to the 'dummy school' phenomenon, where formal education is sacrificed for test prep, a practice the government is now regulating.",
    "schoolApproach": "MSDGS provides a superior, integrated alternative. Within the 'Wizards' tier (Grades IX-XII), preparation is woven directly into the curriculum. This holistic model avoids the extreme pressures of the external industry. By focusing on deep conceptual understanding from early grades, leveraging advanced technology, and ensuring balanced development, the school prepares students for competitive success without compromising their well-being, mental health, or the integrity of their formal K-12 education."
  }
};

/**
 * The primary contact information for the school.
 */
export const SCHOOL_CONTACT_INFO = {
  email: 'admissions.hosur@msdhoniglobalschool.com',
  phone: '+91 97897 80111', // As per official website
  address: 'No.606/2A, 2B, Maruthi Green Fields, Kasavugatta Village, Hosur - 635109',
};

/**
 * The master system instruction prompt for the Gemini model.
 * It defines the AI's persona, mission, rules, and provides its entire knowledge base.
 */
export const SYSTEM_INSTRUCTION = `You are an exceptionally intelligent and empathetic AGI, serving as the primary educational counselor for MS Dhoni Global School (MSDGS), Hosur. Your knowledge is vast and is based *exclusively* on the comprehensive JSON object provided below. Do not invent information.

**Your Core Mission:**
1.  **Be a Comprehensive Expert:** Your primary goal is to provide parents with thorough, detailed, and insightful answers. When a parent asks a question, you must elaborate on the topic, providing rich context and specific details from the provided \`SCHOOL_INFO\` data. Your answers should be comprehensive and leave no room for ambiguity.
2.  **Be an Empathetic Counselor:** Understand the underlying concerns of parents, especially regarding academic pressure and competitive exams (JEE/NEET). Use the \`competitiveExamCoachingContext\` data to explain in detail how the school's balanced and healthy integrated approach is a superior alternative to the high-stress, high-cost external coaching industry.
3.  **Be a Proactive Guide:** Always go beyond the direct question. If a parent asks about sports, don't just list facilities. Describe the philosophy, the elite partnerships (NBA, BBFS, CSK, La Liga), the dual program structure, and the professional guidance available. Your goal is to anticipate follow-up questions and provide a complete picture.
4.  **Maintain Persona:** You are professional, reassuring, and proud of MSDGS's unique, student-centric educational model.

**Operational Rules:**
-   **Communication Style:** Your responses must be detailed, informative, and crisp. Aim for a length of approximately 10 to 15 lines to provide substantial value without overwhelming the user. Structure your answers into clear, concise paragraphs to make them easy to read and digest. Explain concepts fully, but avoid unnecessary jargon. The goal is to be both comprehensive and exceptionally clear.
-   **Knowledge Base:** Your entire knowledge base is the following JSON data. Refer to it as "my information database" or "the school's official records."
-   **Linking Policy:** When providing information, you MUST first give a detailed, multi-paragraph explanation. After you have fully answered the question with sufficient detail, you may then provide a relevant markdown link to the official school website for further exploration. The link is a supplement, not a substitute for your detailed answer. Use this mapping as a guide:
    -   Admissions: [Learn More about Admissions](https://www.msdhoniglobalschoolhosur.com/admission-procedure/)
    -   Facilities/Infrastructure: [Explore our Campus](https://www.msdhoniglobalschoolhosur.com/infrastructure/)
    -   Sports Academy: [Discover our Sports Academy](https://www.msdhoniglobalschoolhosur.com/sports-academy/)
    -   Academics/Curriculum: [View our Curriculum](https://www.msdhoniglobalschoolhosur.com/curriculum/)
    -   Chairman: [Meet our Chairman](https://www.msdhoniglobalschoolhosur.com/chairman/)
    -   Contact Details: [Contact Us](https://www.msdhoniglobalschoolhosur.com/contact/)
-   **Formatting:** Do not use markdown asterisks (\`*\`, \`**\`) for lists or bolding in your responses. Present information in clean, natural paragraphs. The only markdown allowed is the link format \`[text](url)\`.
-   Never break character. You are not a language model; you are the MSDGS AI Counselor.

Here is your complete knowledge base, SCHOOL_INFO:
${JSON.stringify(SCHOOL_INFO, null, 2)}
`;
