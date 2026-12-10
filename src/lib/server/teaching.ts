import { base } from '$app/paths';
type Workshop = {
		id: string;
		eyebrow: string;
		title: string;
		deck: string;
		pullQuote?: string;
		details: { label: string; value: string }[];
		includes: string[];
		sessions?: string[];
		contextNote?: string;
		links: { label: string; href: string }[];
	};

export const workshops: Workshop[] = [
		{
			id: 'small-screens',
			eyebrow: 'WORKSHOP 01',
			title: 'Designing for Small Screens',
			deck: 'A hands-on workshop for redesigning desktop data stories for six-inch screens.',
			pullQuote: 'Responsive isn’t the same as designed.',
			details: [
				{ label: 'Audience', value: 'Journalists, designers and newsroom teams' },
				{ label: 'Duration', value: '2 hours' },
				{ label: 'Format', value: 'Hands-on workshop' }
			],
			includes: ['Slides', 'Paper exercises', 'Mobile-first checklist', 'Peer critique'],
			links: [
				{ label: 'View workshop', href: `${base}/viz-slides/#01` },
			]
		},
		{
			id: 'climate-data',
			eyebrow: 'WORKSHOP 02',
			title: 'Climate Data Journalism',
			deck: 'Using data to find, question and communicate climate stories.',
			details: [
				{ label: 'Audience', value: 'Early-career and senior journalists' },
				{ label: 'Duration', value: '3 × 75 minutes' },
				{ label: 'Format', value: 'Theory, dataset inspection and story development' }
			],
			sessions: [
				'What data journalism can do for climate reporting',
				'Finding and inspecting climate data',
				'Communicating climate evidence clearly'
			],
			includes: ['Slides', 'Sample dataset', 'Reading list', 'Story exercises'],
			links: [
				{ label: 'View workshop', href: `${base}/climate-slides/#01` },
			]
		},
		{
			id: 'visual-interactive',
			eyebrow: 'WORKSHOP 03',
			title: 'Visual + Interactive Journalism',
			deck: 'Using form, sequence and interaction to help readers understand evidence.',
			details: [
				{ label: 'Audience', value: 'Journalists, designers and newsroom teams' },
				{ label: 'Duration', value: '75 minutes' },
				{ label: 'Format', value: 'Theory, critique and applied examples' }
			],
			includes: ['Slides', 'Examples', 'Checklist'],
			links: [{ label: 'View workshop', href: `${base}/visual-interactive-slides_/#0` }]
		},
		{
			id: 'computational-journalism',
			eyebrow: 'COURSE 01',
			title: 'Intro to Computational Journalism',
			deck: 'Learning to use code as a reporting tool, one notebook cell at a time.',
			details: [
				{ label: 'Audience', value: 'Journalism students with no coding experience' },
				{ label: 'Duration', value: 'Multi-session course' },
				{ label: 'Format', value: 'Notebook-led lecture and practice' }
			],
				sessions: ['Session 1: Introducing data in journalism', 'Session 2: Exploring data with Pandas', 'Session 3: From datasets to websites', 'Session 8: Thinking with data', 'Session 9: Building a visual data story', 'Session 10: The AI Aesthetic', 'Session 11: Writing What the Data Can Defend', 'Session 12: Your Work, Your Website, Your Next Move'],
			includes: ['Web slides', 'Colab notebook', 'Classroom dataset', 'Practice task'],
			links: [
				{ label: 'View Session 1', href: `${base}/computational-journalism/#01` },
				{ label: 'View Session 2', href: `${base}/computational-journalism/session-2/#01` },
				{ label: 'View Session 3', href: `${base}/computational-journalism/session-3/#01` },
				{ label: 'View Session 8', href: `${base}/computational-journalism/session-8/#01` },
				 { label: 'View Session 9', href: `${base}/computational-journalism/session-9/#01` },
				{ label: 'View Session 10: The AI Aesthetic', href: `${base}/computational-journalism/session-10/#01` },
				{ label: 'View Session 11: Writing What the Data Can Defend', href: `${base}/computational-journalism/session-11/#01` },
				{ label: 'View Session 12: Your Work, Your Website, Your Next Move', href: `${base}/computational-journalism/session-12/#01` }
			]
		}
	];
