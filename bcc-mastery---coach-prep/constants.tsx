
import { Question, Flashcard } from './types';

/**
 * EXAM_LIBRARY: Scenario-based ethics questions with integrated connecting questions
 * to facilitate deep conceptual bridges.
 */
export const EXAM_LIBRARY: Question[] = [
  {
    id: 'ETH-001',
    category: 'Ethics and Professional Responsibility',
    text: "A client discloses they are considering leaving their spouse but haven't told anyone yet. They ask you to keep this completely confidential. Your BEST response is to:",
    options: [
      "Assure them it will remain confidential since marital decisions aren't reportable",
      "Explain confidentiality limits if children or vulnerable adults are at risk of harm",
      "Suggest they speak with a therapist first since this involves emotional trauma",
      "Document the disclosure carefully in case legal issues arise later"
    ],
    correctAnswer: 1,
    explanation: "Confidentiality is not absolute; coaches must disclose limits, specifically regarding the safety of children or vulnerable adults (Standard 1.A).",
    connectingQuestion: "How would your response shift if the client hinted that their spouse had become physically aggressive recently?"
  },
  {
    id: 'ETH-002',
    category: 'Ethics and Professional Responsibility',
    text: "You discover your client is the sibling of your business partner. What should you do FIRST?",
    options: [
      "Continue coaching since family relationships don't create conflict",
      "Disclose the connection to the client and discuss potential impacts on objectivity",
      "Immediately terminate the coaching relationship",
      "Ask your business partner not to discuss the client with you"
    ],
    correctAnswer: 1,
    explanation: "Standard 1.B: Transparency regarding potential dual relationships is the priority to ensure objectivity and informed consent.",
    connectingQuestion: "If the client insisted on continuing despite the conflict, what 'rules of engagement' would you add to your coaching agreement?"
  },
  {
    id: 'ETH-003',
    category: 'Ethics and Professional Responsibility',
    text: "A corporate sponsor paying for coaching requests a detailed summary of each session. The client has not consented to this level of disclosure. You should:",
    options: [
      "Provide summaries since the sponsor is paying for services",
      "Share only progress toward agreed-upon metrics with client permission",
      "Refuse all communication with the sponsor to protect confidentiality",
      "Let the client decide what to share after each session"
    ],
    correctAnswer: 1,
    explanation: "Standard 1.A/1.E: The coach's primary obligation is to the coachee's confidentiality, even when a third-party sponsor is funding the engagement.",
    connectingQuestion: "What if the sponsor demands the data as part of a performance improvement plan (PIP)? How does Standard 1.S (Coerced Coaching) apply?"
  },
  {
    id: 'ETH-004',
    category: 'Ethics and Professional Responsibility',
    text: "During coaching, a client reveals symptoms consistent with clinical depression including insomnia and hopelessness. Your ethical obligation is to:",
    options: [
      "Continue coaching while encouraging better sleep hygiene",
      "Discuss scope of practice limitations and suggest mental health evaluation",
      "Immediately report to their employer's wellness program",
      "Provide psychoeducation about depression while continuing coaching"
    ],
    correctAnswer: 1,
    explanation: "Standard 1.N: Coaches must recognize the boundaries of their competence and refer clients to licensed mental health professionals for clinical issues.",
    connectingQuestion: "How do you distinguish between 'low mood' (coachable) and 'clinical depression' (referral-required) during a screening session?"
  },
  {
    id: 'ETH-005',
    category: 'Ethics and Professional Responsibility',
    text: "A client asks you to write a letter supporting their disability accommodation request at work. You should:",
    options: [
      "Write the letter since you've observed their challenges firsthand",
      "Decline and explain coaches don't provide clinical/medical documentation",
      "Offer to coach them on how to request accommodations themselves",
      "Refer to a therapist who can write the letter"
    ],
    correctAnswer: 1,
    explanation: "Rationale: Coaches are not clinical professionals and cannot provide medical or psychological documentation for legal or workplace accommodations.",
    connectingQuestion: "Standard 1.N: If the client feels 'betrayed' by your refusal, how would you rebuild rapport while maintaining this boundary?"
  },
  {
    id: 'ETH-006',
    category: 'Ethics and Professional Responsibility',
    text: "You receive a subpoena requesting your coaching records for a client involved in litigation. You should:",
    options: [
      "Immediately release all records to comply with legal process",
      "Contact the client and consult an attorney before responding",
      "Destroy records to protect client confidentiality",
      "Claim coaching records are privileged and refuse to comply"
    ],
    correctAnswer: 1,
    explanation: "Rationale: Standard 1.F. Unlike legal or medical privilege, coaching confidentiality is often not legally protected. Consultation with counsel is necessary to manage legal dimensions.",
    connectingQuestion: "What steps can you take during the initial contracting phase (Standard 1.A) to warn clients about the possibility of legal subpoenas?"
  },
  {
    id: 'ETH-007',
    category: 'Ethics and Professional Responsibility',
    text: "A client offers you a 20% discount on their luxury vacation rental for your honeymoon. You should:",
    options: [
      "Accept since it's a personal discount not related to coaching services",
      "Decline the offer and discuss potential boundary implications",
      "Accept but report the gift to your coaching supervisor",
      "Negotiate a smaller discount to avoid appearance of impropriety"
    ],
    correctAnswer: 1,
    explanation: "Rationale: Standard 1.B/1.K. Substantial gifts create dual relationships or obligations that can compromise professional objectivity.",
    connectingQuestion: "How would your response differ if the gift was a small, culturally traditional item (e.g., a hand-carved bowl) given at the end of an engagement?"
  }
];

export const INITIAL_QUESTIONS = EXAM_LIBRARY;

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'f1',
    category: 'Ethics',
    front: 'Dual Relationship (Standard 1B)',
    back: 'A situation where a coach has a professional relationship and another distinct relationship with the client. Must be disclosed and assessed for impact on objectivity.'
  },
  {
    id: 'f2',
    category: 'Ethics',
    front: 'Scope of Practice (Standard 1N)',
    back: 'The defined boundaries of coaching. BCCs must not provide clinical, medical, or psychological services and must refer when such needs arise.'
  }
];
