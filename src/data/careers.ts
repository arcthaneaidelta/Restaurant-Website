export type CareerDepartment =
  | 'Restaurant Operations'
  | 'Kitchen and Culinary'
  | 'Management'
  | 'Corporate and Support';

export interface CareerOpening {
  id: string;
  title: string;
  department: CareerDepartment;
  location: string;
  province: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Full-Time Salaried';
  shortDescription: string;
  overview: string;
  responsibilities: string[];
  qualifications: string[];
}

export const CAREER_CATEGORIES: {
  name: CareerDepartment;
  number: string;
  summary: string;
  detail: string;
}[] = [
  {
    name: 'Restaurant Operations',
    number: '01',
    summary: 'Warm, attentive dining room and bar teams who shape how every guest feels from arrival to farewell.',
    detail: 'Servers, hosts, bartenders, and guest experience specialists.',
  },
  {
    name: 'Kitchen and Culinary',
    number: '02',
    summary: 'Cooks and culinary leaders committed to seasonal prep, calm execution, and respectful kitchens.',
    detail: 'Sous chefs, line cooks, prep artisans, and pastry support.',
  },
  {
    name: 'Management',
    number: '03',
    summary: 'People-first leaders who mentor teams, steward neighborhood relationships, and run thoughtful rooms.',
    detail: 'General managers, assistant managers, and floor supervisors.',
  },
  {
    name: 'Corporate and Support',
    number: '04',
    summary: 'Multi-location support specialists enabling new openings, franchise partner readiness, and training.',
    detail: 'Operations coordinators, culinary training, and partner support.',
  },
];

export const JOB_OPENINGS: CareerOpening[] = [
  {
    id: 'gm-toronto',
    title: 'Restaurant General Manager',
    department: 'Management',
    location: 'Toronto, Ontario',
    province: 'Ontario',
    employmentType: 'Full-Time Salaried',
    shortDescription:
      'Lead overall guest hospitality, team mentorship, and daily dining room excellence at our Toronto flagship demonstration location.',
    overview:
      'As Restaurant General Manager, you set the tone for our dining room and kitchen partnership—cultivating an organized, respectful workplace while ensuring every service reflects HEARTH & FIELD’s standard of calm, personal hospitality.',
    responsibilities: [
      'Guide daily service execution across front-of-house and culinary leadership teams.',
      'Recruit, onboard, and coach supervisors and hourly hospitality professionals.',
      'Steward local neighborhood relationships, private dining inquiries, and community events.',
      'Oversee scheduling, inventory rhythm, guest feedback, and operational quality standards.',
    ],
    qualifications: [
      'Experience leading full-service contemporary dining rooms in a general manager or senior AGM capacity.',
      'Calm, people-centered leadership style with strong communication habits.',
      'Working familiarity with Canadian provincial food safety, responsible beverage service, and workplace standards.',
      'Genuine appreciation for seasonal food, thoughtful design, and community-focused hospitality.',
    ],
  },
  {
    id: 'sous-chef-vancouver',
    title: 'Sous Chef',
    department: 'Kitchen and Culinary',
    location: 'Vancouver, British Columbia',
    province: 'British Columbia',
    employmentType: 'Full-Time Salaried',
    shortDescription:
      'Partner with our Head Chef to lead seasonal prep, line execution, and culinary mentorship in Mount Pleasant.',
    overview:
      'Our kitchens are built on organization, respect, and honest technique. As Sous Chef, you will guide daily prep from scratch, uphold food quality on the hearth and pass, and mentor cooks in a supportive culinary environment.',
    responsibilities: [
      'Supervise daily kitchen preparation, station readiness, and service pacing across lunch and dinner.',
      'Train and mentor line and prep cooks on seasonal recipes, knife work, and station cleanliness.',
      'Manage produce ordering, rotation, and waste-conscious prep practices alongside the Head Chef.',
      'Maintain rigorous food safety, allergen awareness, and sanitation standards.',
    ],
    qualifications: [
      'Proven culinary leadership in a scratch-cooking, full-service restaurant kitchen.',
      'Strong command of roasting, grill/hearth cookery, sauces, and vegetable-forward seasonal plating.',
      'Ability to keep a composed, respectful kitchen tone during peak dining hours.',
      'Valid provincial food handler certification (or willingness to complete prior to start).',
    ],
  },
  {
    id: 'line-cook-calgary',
    title: 'Line Cook',
    department: 'Kitchen and Culinary',
    location: 'Calgary, Alberta',
    province: 'Alberta',
    employmentType: 'Full-Time',
    shortDescription:
      'Prepare fresh seasonal components and execute thoughtful dishes across grill, sauté, and cold pantry stations.',
    overview:
      'Join a structured, team-oriented kitchen at Beltline Commons where ingredients are treated with care, schedules are respected, and cooks are given clear pathways to grow across stations.',
    responsibilities: [
      'Set up and stock assigned culinary station with fresh daily mise en place.',
      'Cook and plate dishes consistently according to seasonal recipe specifications.',
      'Communicate clearly with expeditors and fellow cooks throughout service.',
      'Maintain a clean, organized station and assist with proper end-of-service breakdown.',
    ],
    qualifications: [
      '1+ years of experience in a full-service kitchen environment preferred.',
      'Strong work ethic, punctuality, and pride in clean, consistent execution.',
      'Receptive to coaching and eager to develop culinary fundamentals.',
      'Flexible availability across afternoon, evening, or weekend shifts.',
    ],
  },
  {
    id: 'foh-ottawa',
    title: 'Front of House Team Member',
    department: 'Restaurant Operations',
    location: 'Ottawa, Ontario',
    province: 'Ontario',
    employmentType: 'Part-Time',
    shortDescription:
      'Welcome neighborhood guests, guide seasonal menu recommendations, and deliver unhurried, attentive table service.',
    overview:
      'At Glebe Canal, our front-of-house team creates a relaxed sense of belonging for weekday regulars and weekend celebrations alike. We value warmth, attentiveness, and teamwork over scripted formality.',
    responsibilities: [
      'Greet guests warmly and guide them smoothly from arrival through table service.',
      'Share clear knowledge of seasonal dishes, ingredients, allergens, and beverage pairings.',
      'Collaborate closely with hosts, bartenders, and kitchen expeditors for seamless pacing.',
      'Keep dining room tables, service stations, and guest touchpoints immaculate.',
    ],
    qualifications: [
      'Prior hospitality, café, or full-service dining room experience is an asset.',
      'Genuine enjoyment in welcoming people and working collaboratively on a team.',
      'Provincial responsible beverage service certification where applicable.',
      'Comfortable thriving in an active, guest-facing dining room.',
    ],
  },
  {
    id: 'ops-coordinator-toronto',
    title: 'Operations Coordinator',
    department: 'Corporate and Support',
    location: 'Toronto, Ontario',
    province: 'Ontario',
    employmentType: 'Full-Time Salaried',
    shortDescription:
      'Support multi-location restaurant openings, partner onboarding materials, and operational readiness across Canada.',
    overview:
      'Working within our central support studio, the Operations Coordinator bridges restaurant leadership and incoming franchise partners—organizing training schedules, opening checklists, and brand standard resources.',
    responsibilities: [
      'Coordinate pre-opening timelines, training calendars, and operational playbooks for new locations.',
      'Assist franchise and corporate restaurant managers with vendor onboarding and supply documentation.',
      'Organize internal communication updates, seasonal menu rollout guides, and quality review notes.',
      'Support community partnership tracking and regional team workshops.',
    ],
    qualifications: [
      'Experience in multi-unit hospitality operations, project coordination, or franchise support.',
      'Exceptional organizational clarity, written communication, and attention to detail.',
      'Empathy for restaurant operators and practical understanding of daily service realities.',
      'Ability to travel occasionally within Canada for illustrative new-store openings.',
    ],
  },
  {
    id: 'supervisor-vancouver',
    title: 'Restaurant Supervisor',
    department: 'Management',
    location: 'Vancouver, British Columbia',
    province: 'British Columbia',
    employmentType: 'Full-Time',
    shortDescription:
      'Support floor leadership, shift transitions, and hands-on guest care alongside our Mount Pleasant management team.',
    overview:
      'Designed for emerging hospitality leaders, the Restaurant Supervisor role blends active floor presence with shift coordination, pre-service briefings, and team support.',
    responsibilities: [
      'Lead engaging pre-shift briefings covering seasonal features, guest notes, and hospitality focus.',
      'Support dining room pacing, table touches, and real-time problem solving during peak hours.',
      'Assist new front-of-house hires during onboarding and shadow shifts.',
      'Manage opening and closing floor checklists accurately and calmly.',
    ],
    qualifications: [
      '2+ years of front-of-house restaurant experience, with prior shift-lead or supervisory exposure.',
      'Poised, encouraging demeanor with both guests and colleagues.',
      'Strong situational awareness and commitment to thoughtful service details.',
      'Eligibility to work in Canada and relevant BC responsible service certification.',
    ],
  },
  {
    id: 'culinary-lead-montreal',
    title: 'Opening Kitchen Supervisor (Pre-Opening)',
    department: 'Kitchen and Culinary',
    location: 'Montreal, Quebec',
    province: 'Quebec',
    employmentType: 'Full-Time Salaried',
    shortDescription:
      'Help establish culinary routines, bilingual kitchen teamwork, and opening readiness for our upcoming Mile End location.',
    overview:
      'Ahead of our illustrative Montreal opening, we are building a founding culinary leadership team focused on clean execution, respectful kitchen culture, and regional grower appreciation.',
    responsibilities: [
      'Collaborate with the culinary opening team on station layout, prep workflows, and team training.',
      'Coach incoming cooks on seasonal specifications and food safety routines.',
      'Ensure smooth bilingual communication between back-of-house and dining room teams.',
      'Uphold consistent culinary presentation from rehearsal dinners through ongoing service.',
    ],
    qualifications: [
      'Supervisory culinary experience in a contemporary full-service restaurant.',
      'Functional bilingual communication (French and English) for team collaboration.',
      'Passion for seasonal ingredients, organized prep systems, and positive mentorship.',
    ],
  },
];
