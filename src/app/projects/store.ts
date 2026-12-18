export interface Project {
  id: string;
  title: string;
  pageTitle: string;
  metaDescription: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  category?: string;
  duration?: string;
  team?: string;
  highlights?: string[];
  details: { heading: string; paragraphs: string[] }[];
  relatedId?: string;
}

export const projects: Project[] = [
  {
    id: "raincouver",
    title: "Raincouver",
    pageTitle: "Raincouver — Vancouver Rain and Dry Hours",
    metaDescription:
      "Find out how often Vancouver gets a four-hour break from the rain. Explore ten years of harbour observations, a trip planner and live radar.",
    description: "Explore Vancouver’s rain history and check live radar.",
    longDescription:
      "How much of a rainy day in Vancouver is actually wet? I built Raincouver to find out. Using hourly weather records from Vancouver Harbour, I found that 67% of rainy days still had four or more dry hours in a row between 9 am and 5 pm.",
    technologies: ["JavaScript", "Node.js", "Python", "Vercel"],
    liveUrl: "https://raincouver.app/",
    // Omit the Code link because https://github.com/ktalebian/raincouver is private.
    imageUrl: "https://raincouver.app/assets/raincouver.jpg",
    category: "Web Development",
    team: "Solo project",
    highlights: [
      "Explore a rain calendar built from 3,469 days of complete observations from 2016 to 2025.",
      "Compare travel dates or check how often a specific time stayed dry for an outdoor event.",
      "Check live radar and the last 24 hours of rainfall from Environment Canada.",
    ],
    details: [
      {
        heading: "A rainy day can still be a good day for a walk",
        paragraphs: [
          "Say the rain wakes you up at 3 am. By breakfast the clouds have cleared and they stay away until dinner. A daily weather record will count that as a rainy day. For someone hoping to walk the seawall, it’s a perfect day.",
          "That distinction shows up a lot in the data. The harbour recorded precipitation on 1,680 days in the sample. On 594 of those days, every hour from 9 am to 5 pm was dry. At the other extreme, 134 days had precipitation in every one of those hours. Even then, a gauge reading tells you little about how long a shower lasted.",
        ],
      },
      {
        heading: "Choosing a time to head out",
        paragraphs: [
          "If you can walk any time on a July day, try switching the chart from all days to rainy days only. A four-hour break shows up on 96% of all July days. Even among the 61 rainy ones, 50 had room for that walk.",
          "A booking changes the question. If a tour leaves at 9 am, a dry stretch starting at noon won’t help. The planner lets you compare specific start times. The calendar goes down to individual dates, where each estimate draws on at most ten years. For a walk today, check the latest radar and the time of the scan.",
        ],
      },
    ],
    relatedId: "sogi123",
  },
  {
    id: "sogi123",
    title: "SOGI 123 Archive",
    pageTitle: "SOGI 123 Archive — Teaching Resources",
    metaDescription:
      "Explore the independent SOGI 123 Archive, with English and French classroom resources, searchable lesson plans and a guide to links in older PDFs.",
    description: "Search SOGI 123 teaching materials in English and French.",
    longDescription:
      "I built an independent archive of the SOGI 123 website so teachers and families can keep finding lesson plans, classroom tools and answers to common questions about sexual orientation and gender identity. The original materials and credits are preserved in both languages.",
    technologies: ["Node.js", "Python", "Cheerio", "Vercel"],
    liveUrl: "https://sogi123archive.org/",
    githubUrl: "https://github.com/ktalebian/sogi123",
    imageUrl:
      "https://sogi123archive.org/wp-content/uploads/2024/05/sogihero.jpg",
    category: "Digital Preservation",
    team: "Solo project",
    highlights: [
      "Kept the original HTML and file checksums so the archive can be verified.",
      "Built resource indexes that work without JavaScript.",
      "Created a guide to updated links for references in archived PDFs.",
    ],
    details: [
      {
        heading: "Finding a lesson from a partial reference",
        paragraphs: [
          "Imagine a colleague sends you a note about a Grade 5 lesson on stereotypes. There are several resources that could fit. One looks at media and gender identity in Grades 4 and 5. Another explores stereotypes and bullying in Grades 5 through 7. The subject, grade range and original title help you tell them apart.",
          "The resource page lets you narrow the search by grade, language, region and type of material. If you already have the title from a reading list, you can go straight to the alphabetical index. That index is part of the page itself, so you can also use your browser’s Find command. A parent can choose the “Resources for Parents” filter to find the questions and answers written for caregivers.",
        ],
      },
      {
        heading: "Keeping a reference useful",
        paragraphs: [
          "A link in a printed lesson plan can outlive the site it points to. Changing the link inside the original PDF would also change the file a reader might want to verify. The separate link guide gives readers a way to follow updated references while keeping a copy of the document they started with.",
          "The archive carries a December 4, 2026 date. It preserves material from SOGI 123, an initiative developed by ARC Foundation. I run this archive independently of both. When you share a resource, the original author, title, language and date help the next reader identify the version you used.",
        ],
      },
    ],
    relatedId: "raincouver",
  },
  {
    id: "twilio-signature-cli",
    title: "Twilio Signature CLI",
    pageTitle: "Twilio Signature CLI for Webhook Testing",
    metaDescription:
      "Generate a Twilio webhook signature from the terminal for a local test. See how the TypeScript CLI handles form fields and where its limits are.",
    description: "A command-line tool for testing Twilio webhook signatures.",
    longDescription:
      "I built a small Node.js command to generate a Twilio webhook signature from the terminal. It gives developers a way to check a local test case without writing a separate application or waiting for a new phone call or text message.",
    technologies: ["Node.js", "TypeScript"],
    githubUrl: "https://github.com/ktalebian/twilio-signature-cli",
    featured: false,
    category: "Command-Line Tools",
    duration: "1 day",
    team: "Solo project",
    details: [
      {
        heading: "A local test for a message handler",
        paragraphs: [
          "Suppose you’re testing how your app handles an incoming text. You have a sample message, a local copy of the handler and a test URL. You want to know whether the handler rejects a request when somebody changes the message after it was signed.",
          "Start with a made-up token for the local test and a few fictional form fields. Generate a signature once and check that your handler accepts the matching fixture. Next, change only the message body and keep the original signature. The validation step should now reject the fixture. Keeping everything else fixed makes the difference easy to trace.",
          "When a matching fixture fails, check the exact URL first. A trailing slash or an encoded query parameter can be easy to miss in a log. For form submissions, check that the validator receives every field with its original value.",
        ],
      },
      {
        heading: "What happens inside the command",
        paragraphs: [
          "The TypeScript entry point uses Commander to read the URL, token and optional form fields. It turns the fields into a JavaScript object and passes them to the twilio-signature package. The command writes the resulting signature to standard output, so a test script can read it directly.",
          "The parser assumes simple key and value pairs. Empty values get skipped, repeating a key replaces the previous value, and an extra equals sign in a value can cut it short. Those are useful limits to know if a sample behaves differently from a real webhook.",
          "Keep production credentials out of terminal history. For a deployed endpoint, use Twilio’s SDK to validate incoming requests, with the correct handling for the content type. The CLI covers the signature generation side of a local test.",
        ],
      },
    ],
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    pageTitle: "Resume Builder — JSON to PDF with React",
    metaDescription:
      "See how I edit my resume in JSON, preview changes in React and print a two-column PDF with experience, projects and skills on the same page.",
    description: "A web application for building professional resumes.",
    longDescription:
      "I built the tool I use to make the resume you can download from this site. It puts a JSON editor next to a two-column preview so I can see what happens to the page as I edit a sentence or add a project.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "/resume.pdf",
    githubUrl: "https://github.com/ktalebian/resume-builder",
    featured: false,
    category: "Web Development",
    duration: "1 day",
    team: "Solo project",
    details: [
      {
        heading: "One bullet, two ways to read it",
        paragraphs: [
          "Look for the voice channel project under Twilio on my resume. The short row of tags gives you a sense of the tools and topics involved. The bullet below tells you what changed for the person on the other end of the call. The wait for a response fell from two seconds to 300 milliseconds.",
          "In a two-column layout, even a small edit can push the last few words onto a new line. Add a couple of those lines and the next job starts much farther down the page. Having the preview open makes the cost of an extra sentence obvious.",
        ],
      },
      {
        heading: "From a local edit to a PDF",
        paragraphs: [
          "The project stores resume content in a JSON file. To try your own version, make a local copy of the repository and edit content/resume.json. Install the dependencies with npm install and start the Vite development server with npm run dev.",
          "If you leave out a comma, the editor flags the error and the preview stays on the last version it could read. Fixing the JSON updates the preview again.",
          "The editor shows when there are unsaved changes. You can collapse it to give the document more space, then open the print dialog to save a PDF. Check the page breaks, particularly around job headings and their first bullets. Look at the narrower column too, where long links and skill names take up more room.",
          "The PDF on this page is an example of the finished result. The source link takes you to the project so you can change the typography, layout or content before printing your own copy.",
        ],
      },
    ],
    relatedId: "personal-website",
  },
  {
    id: "personal-website",
    title: "Personal Website",
    pageTitle: "An iOS-Inspired Portfolio with Next.js",
    metaDescription:
      "Take a look inside my Next.js portfolio, from the iOS-inspired dock and scroll-to-top control to the project pages and built-in resume viewer.",
    description: "iOS-themed personal portfolio website.",
    longDescription:
      "You’re looking at the project. I built my portfolio around a few familiar parts of an iPhone screen, including a status bar, a dock and a little black pill at the top. Each project and job still has its own web address.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Icons"],
    liveUrl: "https://www.koushatalebian.com/",
    githubUrl: "https://github.com/ktalebian/website",
    featured: true,
    category: "Web Development",
    duration: "2 weeks",
    team: "Solo project",
    details: [
      {
        heading: "A quick tour",
        paragraphs: [
          "Start on the home screen and open the folder in the dock. Pick a project and copy its address. Someone opening that link lands directly on the same project. The arrow at the top takes them to the full project list, while the bar along the bottom takes them home.",
          "The other icons offer shortcuts to my story, work history, contact details, resume and GitHub profile. Tap the email address on the contact page to copy it. The document icon opens a PDF viewer with a download button, so you can take a copy of the resume with you.",
          "If you’re looking for the code, each public project links to its own repository. That saves a trip through my GitHub profile to work out which project name matches which repository.",
        ],
      },
      {
        heading: "Where the screen ends",
        paragraphs: [
          "One of the stranger bugs on this site was a disappearing project list. Shrink a desktop browser past the width of a small tablet and the entire Latest Projects section used to vanish. A responsive style was hiding the section just when it needed room to scroll.",
          "Now the portrait sits beside the heading on smaller screens, leaving the full width of the card for the introduction. The project cards follow below, and the dock keeps its place as the content scrolls.",
          "That layout also changes how the black pill works. The browser window can be sitting at the top while you’re halfway down a card. The pill scrolls the panel you were reading back to the beginning and leaves the address alone. It also respects the reduced motion setting on your device.",
        ],
      },
    ],
    relatedId: "resume-builder",
  },
  {
    id: "common-ground",
    title: "Common Ground",
    pageTitle: "Common Ground — Community Event Platform",
    metaDescription:
      "See how I built Common Ground, an event platform that helped people meet in cities and generated over $50,000 in sales across 3,000+ tickets.",
    description:
      "An event platform for making friends in cities, with 2,000+ active members and over $50,000 in ticket sales.",
    longDescription:
      "I co-founded Common Ground to help people make friends in cities. Building the platform meant thinking about a night out from three perspectives. Someone wants to meet new people, a host is bringing a group together, and the team running the platform needs to support both.",
    technologies: [
      "Ts.ED",
      "React",
      "Aurora MySQL",
      "AWS",
      "CloudFront",
      "Node.js",
      "TypeScript",
      "Elasticsearch",
      "OpenAI",
    ],
    featured: true,
    category: "Full-Stack Platform",
    duration: "2 years",
    team: "Co-Founder",
    highlights: [
      "More than 2,000 active members",
      "Over 3,000 tickets sold",
      "More than $50,000 in ticket sales",
    ],
    details: [
      {
        heading: "Three views of the same event",
        paragraphs: [
          "Think about going to an event in a new city. Before buying a ticket, a prospective guest has a fairly personal question to answer. Would I feel comfortable going to this on my own? Knowing the group size or how the evening starts can help someone make that call.",
          "On the other side, a host might run several gatherings. A list of everyone who’s ever attended tells them very little about who to expect on Thursday. The host portal puts event and user management together so organizers can work with their own events.",
          "The employee tools cover the wider platform. A useful example is a member with tickets to two events run by different hosts. A question about that member’s account and a question about attendance on Thursday take you to different parts of the same system.",
        ],
      },
      {
        heading: "How the pieces fit together",
        paragraphs: [
          "I built the platform over two years. The browser interface uses React, with CloudFront distributing the frontend. The backend uses TypeScript and Ts.ED on Node.js, with Aurora MySQL for relational data. I also built the deployment pipeline on AWS, using Elastic Beanstalk for application deployment.",
          "One distinction matters when reading the numbers above. Someone who goes to a dinner in April and a games night in May can account for two tickets but only one membership. Ticket sales measure participation across events, while the member count describes the size of the community.",
        ],
      },
    ],
    relatedId: "sk-cloud-computing",
  },
  {
    id: "sk-cloud-computing",
    title: "S&K Cloud Computing",
    pageTitle: "S&K Cloud Computing for Municipalities",
    metaDescription:
      "How we brought municipal office workflows to the web with AngularJS and Laravel, automatic Excel exports and Google and Apple calendar syncing.",
    description:
      "A web application for municipal offices with automatic Excel exports and calendar syncing.",
    longDescription:
      "I co-founded S&K Cloud Computing to bring municipal office work onto the web. The people using the software already had a way of working. They knew where to find a date on a form, how to read a spreadsheet and where to check the week’s schedule.",
    technologies: [
      "AngularJS",
      "Laravel",
      "Excel Integration",
      "Calendar Sync",
    ],
    featured: false,
    category: "Enterprise Software",
    duration: "2 years",
    team: "Co-Founder",
    highlights: [
      "We worked with three customers, including a municipal government agency. Two more districts expressed interest.",
      "We used AngularJS for the interface and Laravel for the backend.",
      "The platform exported data to Excel and synchronized with Google and Apple calendars.",
    ],
    details: [
      {
        heading: "What happens when a date changes?",
        paragraphs: [
          "Consider a meeting that moves from Tuesday to Thursday. Someone preparing the agenda needs to see the new date in the office records. A colleague heading out to the meeting needs to see it on a calendar. Someone preparing a report may need the same information in a spreadsheet.",
          "That example gets at the design problem. A date can appear in three places, and each person has a good reason to use a different one. Asking everyone to check a new application before leaving the office would add another step to an already familiar routine.",
        ],
      },
      {
        heading: "Working with the tools already on the desk",
        paragraphs: [
          "We used existing office practices as the starting point for the screens. A familiar arrangement of fields gives someone a place to start on their first day with the software. That matters even for a simple task like finding the right record while someone waits on the phone.",
          "Automatic Excel exports let staff carry the data into the spreadsheets they used for reporting. Calendar syncing served a different purpose. An exported spreadsheet captures a point in time, while a calendar needs to keep up with changes. If you open an old export after a meeting moves, it helps to know when that copy was made.",
        ],
      },
    ],
    relatedId: "common-ground",
  },
];
