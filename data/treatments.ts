export type Treatment = {
  slug: string;
  title: string;
  group: "Orthopaedic" | "Neurological";
  summary: string;
  focus: string[];
};

export const treatments: Treatment[] = [
  {
    slug: "neck-pain",
    title: "Neck Pain",
    group: "Orthopaedic",
    summary:
      "Cervical pain, stiffness and tension, often from posture, desk work or age-related changes. We assess the whole picture before treating the symptom.",
    focus: ["Posture and ergonomic assessment", "Manual therapy and mobilisation", "Targeted strengthening and stretching"],
  },
  {
    slug: "shoulder-pain",
    title: "Shoulder Pain",
    group: "Orthopaedic",
    summary:
      "Pain or restricted movement in the shoulder, from rotator cuff problems to frozen shoulder and post-injury stiffness.",
    focus: ["Range-of-motion testing", "Rotator cuff strengthening", "Mobility and loading progression"],
  },
  {
    slug: "back-pain",
    title: "Back Pain",
    group: "Orthopaedic",
    summary:
      "Low back discomfort that limits sitting, standing or lifting. Recovery starts with an assessment of how you move, not just where it hurts.",
    focus: ["Movement and strength assessment", "Core stabilisation training", "Ergonomic and lifestyle guidance"],
  },
  {
    slug: "elbow-pain",
    title: "Elbow Pain",
    group: "Orthopaedic",
    summary:
      "Tennis elbow, golfer's elbow and other overuse injuries treated with graded loading rather than rest alone.",
    focus: ["Tendon assessment", "Graded eccentric loading", "Grip and forearm strengthening"],
  },
  {
    slug: "hip-pain",
    title: "Hip Pain",
    group: "Orthopaedic",
    summary:
      "Hip pain and stiffness affecting walking, stairs or sitting, including osteoarthritis and post-operative recovery.",
    focus: ["Gait analysis", "Hip strengthening", "Mobility and balance work"],
  },
  {
    slug: "knee-pain",
    title: "Knee Pain",
    group: "Orthopaedic",
    summary:
      "Knee pain from injury, arthritis or surgery. We build strength and confidence around the joint so you can return to daily activity.",
    focus: ["Quadriceps and glute strengthening", "Joint mobilisation", "Return-to-activity planning"],
  },
  {
    slug: "ankle-pain",
    title: "Ankle Pain",
    group: "Orthopaedic",
    summary:
      "Ankle sprains, instability and lingering pain after injury, treated with balance and stability training.",
    focus: ["Swelling and mobility management", "Proprioception and balance", "Strength progression"],
  },
  {
    slug: "foot-pain",
    title: "Foot Pain",
    group: "Orthopaedic",
    summary:
      "Plantar fasciitis, heel pain and other foot problems that make every step uncomfortable.",
    focus: ["Footwear and gait review", "Plantar fascia loading", "Calf and foot strengthening"],
  },
  {
    slug: "hand-pain",
    title: "Hand Pain",
    group: "Orthopaedic",
    summary:
      "Wrist, hand and finger pain affecting grip, typing or everyday tasks, managed with hand therapy and exercise.",
    focus: ["Grip and dexterity assessment", "Joint and tendon mobilisation", "Functional hand training"],
  },
  {
    slug: "tricep-pain",
    title: "Tricep Pain",
    group: "Orthopaedic",
    summary:
      "Pain in the back of the arm from overuse, strain or training errors, treated with progressive loading.",
    focus: ["Muscle and tendon assessment", "Progressive strengthening", "Training-load advice"],
  },
  {
    slug: "hemiplegia",
    title: "Hemiplegia",
    group: "Neurological",
    summary:
      "Weakness or paralysis on one side of the body, most commonly after stroke. Recovery focuses on relearning movement and independence.",
    focus: ["Functional task training", "Balance and gait retraining", "Spasticity and tone management"],
  },
  {
    slug: "paraplegia",
    title: "Paraplegia",
    group: "Neurological",
    summary:
      "Loss of movement or sensation in the lower body, often after spinal cord injury. Rehabilitation centres on mobility, transfers and daily living.",
    focus: ["Wheelchair and transfer skills", "Upper-body strength", "Bladder, bowel and pressure-care support"],
  },
  {
    slug: "monoplegia",
    title: "Monoplegia",
    group: "Neurological",
    summary:
      "Weakness affecting a single limb, from stroke, nerve injury or other neurological causes.",
    focus: ["Specific limb retraining", "Strength and coordination", "Compensatory strategies"],
  },
  {
    slug: "diplegia",
    title: "Diplegia",
    group: "Neurological",
    summary:
      "Weakness affecting two limbs, typically both legs, often seen in cerebral palsy and spinal conditions.",
    focus: ["Gait training", "Spasticity management", "Functional independence work"],
  },
  {
    slug: "quadriplegia",
    title: "Quadriplegia",
    group: "Neurological",
    summary:
      "Involvement of all four limbs, usually after cervical spinal cord injury. Care combines intensive rehab with long-term function planning.",
    focus: ["Respiratory and positioning care", "Assisted mobility training", "Adaptive equipment and caregiver training"],
  },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  focus: string[];
};

export const services: Service[] = [
  {
    slug: "strains-and-sprains",
    title: "Strains & Sprains",
    summary:
      "Acute muscle and ligament injuries assessed early, treated well and rehabilitated back to full activity.",
    focus: ["Early pain and swelling control", "Graded loading", "Return-to-sport testing"],
  },
  {
    slug: "paralysis",
    title: "Paralysis",
    summary:
      "Rehabilitation for hemiplegia, paraplegia and quadriplegia, with a focus on function, mobility and independence.",
    focus: ["Functional retraining", "Assistive devices", "Caregiver education"],
  },
  {
    slug: "amputations",
    title: "Amputations",
    summary:
      "Pre- and post-amputation rehabilitation, including stump care, strengthening and prosthetic training.",
    focus: ["Residual limb care", "Prosthetic fitting preparation", "Gait and balance training"],
  },
  {
    slug: "neurological",
    title: "Neurological Rehabilitation",
    summary:
      "For stroke, Parkinson's, multiple sclerosis, spinal cord injury and other neurological conditions, delivered by a specialised team.",
    focus: ["Neuro physiotherapy", "Occupational therapy", "Cognitive and speech support"],
  },
  {
    slug: "brain-injury",
    title: "Brain Injury",
    summary:
      "Structured recovery after traumatic or acquired brain injury, paced to the patient's stage of recovery.",
    focus: ["Motor recovery", "Cognitive rehabilitation", "Family and caregiver coaching"],
  },
  {
    slug: "arthritis",
    title: "Arthritis",
    summary:
      "Managing joint pain and stiffness in rheumatoid arthritis and osteoarthritis while keeping you active.",
    focus: ["Joint protection", "Pain management", "Low-impact strength work"],
  },
  {
    slug: "orthopedic",
    title: "Orthopaedic Rehabilitation",
    summary:
      "Recovery after fractures, joint replacement and soft-tissue surgery, with a clear progression path.",
    focus: ["Post-operative protocols", "Strength and mobility", "Functional milestones"],
  },
  {
    slug: "joint-mobilization",
    title: "Joint Mobilisation",
    summary:
      "Hands-on manual therapy to restore joint movement, combined with exercise so the gains last.",
    focus: ["Manual techniques", "Mobility exercises", "Pain and range review"],
  },
  {
    slug: "exercise",
    title: "Therapeutic Exercise",
    summary:
      "Individualised exercise programmes for strength, balance, endurance and long-term wellness.",
    focus: ["Individual programme design", "Progressive loading", "Home programme coaching"],
  },
];

export const treatmentGroups = [
  { label: "Orthopaedic", items: treatments.filter((t) => t.group === "Orthopaedic") },
  { label: "Neurological", items: treatments.filter((t) => t.group === "Neurological") },
];
