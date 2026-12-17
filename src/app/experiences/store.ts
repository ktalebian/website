export interface Experience {
  id: string;
  company: string;
  companyLogo: string;
  position: string;
  duration: string;
  location: string;
  pageTitle: string;
  description: string;
  contextTitle: string;
  context: string[];
  related: { href: string; label: string; text: string }[];
  achievements: string[];
  technologies: string[];
  current?: boolean;
  companyUrl?: string;
  teamSize?: string;
  reportingTo?: string;
}

export const experiences: Experience[] = [
  {
    id: "twilio-r-and-d",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Principal-level R&D",
    duration: "01/2025 – present",
    location: "Vancouver, British Columbia, Canada",
    pageTitle: "AI Research and API Design at Twilio",
    description:
      "I lead work on Twilio’s APIs for AI agents and tool calling, and built integrations for product launches with OpenAI and Google Gemini.",
    achievements: [
      "I’m adapting Twilio’s APIs so applications built around large language models can use them as tools.",
      "I engineered integrations for OpenAI and Gemini launches. That work led to three publications and one patent filing that remains unpublished.",
      "I also lead Horizon 3 research into uses of AI beyond Twilio’s existing products. The specifics of that work are confidential.",
    ],
    contextTitle: "What changes when an agent calls an API?",
    context: [
      "A developer reading an API reference can compare examples, try a request and inspect the response. In a conversation, an agent may have to choose an operation and supply its inputs from a few words spoken by a caller. A distinction that looks obvious on a screen can be easy to miss in speech.",
      "Take a simple request to send a message. Who should receive it? Is the caller dictating a draft or asking to send it now? If a previous attempt timed out, has the message already gone out? Those questions touch three different parts of the design. The tool needs a precise description, the application needs to know what the caller authorized, and the result needs to tell the agent what happened.",
      "My research also covers how agents communicate with one another. I’ve worked with voice and text agents and explored the Model Context Protocol (MCP) and Agent2Agent (A2A). One question that carries across both settings is how much authority should pass from one participant to the next.",
    ],
    related: [
      {
        href: "/experiences/twilio-principal-software-engineer-2024",
        label: "Twilio AI Assistant, 2024–2025",
        text: "My earlier work on a real-time voice channel shows how delays in a model’s response affect the person on the other end of a call.",
      },
      {
        href: "/projects/twilio-signature-cli",
        label: "Twilio Signature CLI",
        text: "I built this small personal tool to generate Twilio signatures. It gives developers a way to test a signed request from the command line.",
      },
    ],
    technologies: ["LLMs", "AI Integration", "API Design", "OpenAI", "Gemini"],
    current: true,
    companyUrl: "https://twilio.com",
  },
  {
    id: "twilio-principal-software-engineer-2024",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Principal Software Engineer",
    duration: "06/2024 – 01/2025",
    location: "Vancouver, British Columbia, Canada",
    pageTitle: "Twilio AI Assistant and Real-Time Voice",
    description:
      "I brought Twilio AI Assistant to Developer Preview, built its voice channel and cut model response time from two seconds to 300 milliseconds.",
    achievements: [
      "I led the production rollout of Twilio AI Assistant from proof of concept to Developer Preview.",
      "I built the real-time voice channel with Twilio Media Streams. I reduced the model’s response latency by 85%, from two seconds to 300 milliseconds.",
      "I designed internal tools to evaluate large language models and inspect how they behaved in the application.",
    ],
    contextTitle: "Where the pause comes from",
    context: [
      "Two seconds can feel short while you’re reading a chat window. Try waiting that long after someone finishes speaking on the phone. The caller may start to repeat the question just as the assistant starts to answer. That overlap makes it harder for either side to finish a thought.",
      "Several things have to happen between a caller asking a question and hearing a reply. The application has to receive the audio, process what was said, get a response from the model and play the answer back. The 300-millisecond figure measures the model’s part of that exchange. The time a caller hears also depends on the rest of the audio path.",
      "Timing is only one way to judge a conversation. An evaluation can compare two versions of an assistant on the same question. Observability tools help explain a particular answer by showing what happened during that interaction. I worked on both kinds of tooling as the product moved toward preview.",
    ],
    related: [
      {
        href: "/experiences/twilio-principal-software-engineer-2023",
        label: "Cross-team architecture, 2023–2024",
        text: "Before working on AI Assistant, I helped Twilio teams design new products and decide how existing services should behave during a partial outage.",
      },
      {
        href: "/experiences/twilio-r-and-d",
        label: "AI research at Twilio, 2025 onward",
        text: "My focus expanded from building a conversational product to designing the APIs that agents can call while helping someone.",
      },
    ],
    technologies: [
      "AI Assistant",
      "LLM",
      "LangChain",
      "Lakera",
      "Galileo",
      "Firecrawl",
      "Pinecode",
      "Media Streams",
    ],
    companyUrl: "https://twilio.com",
  },
  {
    id: "twilio-principal-software-engineer-2023",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Principal Software Engineer",
    duration: "05/2023 – 06/2024",
    location: "Vancouver, British Columbia, Canada",
    pageTitle: "Twilio Flex Architecture and Reliability",
    description:
      "I helped teams at Twilio design new products and built a fallback for Twilio Flex that kept parts of the service available during outages.",
    achievements: [
      "I joined product teams as a temporary architect to lead design work on new products.",
      "I helped teams resolve conflicting assumptions about how their parts of a system would work together.",
      "I designed and implemented a fallback for Twilio Flex so the service could keep operating with reduced functionality during a partial outage.",
    ],
    contextTitle: "Which parts of a service can keep running?",
    context: [
      "At Twilio we called this arrangement a “loan architect.” I would join a team to work on a design problem that crossed team boundaries. An interface can make sense to the people building a service and still leave an important question unanswered for the team using it.",
      "Consider a contact centre where an agent can take a call and look up information about the caller. If the lookup service becomes unavailable, should the agent still be able to answer the call? What should the interface show in place of the missing information? This example illustrates the kind of decision behind a fallback.",
      "Keeping the useful parts of a product available requires a clear distinction between information that is missing and a genuine empty result. A failed lookup, for instance, tells the agent nothing about whether the caller has an account. The team providing the data and the team displaying it need to agree on that distinction for the fallback to work.",
    ],
    related: [
      {
        href: "/experiences/twilio-tech-lead",
        label: "Leading engineering on Flex, 2021–2023",
        text: "My earlier Flex work covered the engine that ran workflows and the service that handled incoming requests. Each had a different measure of capacity.",
      },
      {
        href: "/experiences/twilio-principal-software-engineer-2024",
        label: "Twilio AI Assistant, 2024–2025",
        text: "In June 2024 I moved into a product rollout where the design questions included how to measure the quality and speed of a spoken reply.",
      },
    ],
    technologies: [
      "System Architecture",
      "Twilio Flex",
      "Service Continuity",
      "Cross-functional Design",
    ],
    companyUrl: "https://twilio.com",
  },
  {
    id: "twilio-tech-lead",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Tech Lead",
    duration: "09/2021 – 06/2023",
    location: "Vancouver, British Columbia, Canada",
    pageTitle: "Twilio Flex Workflows with Temporal",
    description:
      "I designed a Temporal execution engine for Twilio Flex that handled over 1,000 workflow transitions per second and scaled its edge service.",
    achievements: [
      "I designed the next generation of the Flex workflow engine with Temporal. It handled more than 1,000 transitions per second, five times the throughput of Twilio Studio.",
      "I scaled the Flex edge service beyond 1,000 requests per second. Its sustained throughput reached ten times the API edge benchmark.",
      "The workflow design led to a US patent application. I’m one of five inventors named on the publication.",
    ],
    contextTitle: "Two ways to measure a busy service",
    context: [
      "A workflow describes the steps in an interaction. Imagine a customer contacting a support team. The application might collect a few details, route the request to an agent and wait for a reply. Each time the workflow moves from one state to another, the engine handles a transition.",
      "One customer interaction can involve many transitions. It can also spend most of its time waiting for someone to respond. When a reply arrives, the engine needs to know which interaction to resume and which step comes next. That’s the kind of work the Temporal engine handles.",
      "The edge service has a different job. It receives requests from applications, so its capacity is measured in requests per second. A single request might start a workflow that continues long after the request finishes. That’s why the two performance figures above have different units and use different systems as their benchmarks.",
    ],
    related: [
      {
        href: "https://patents.google.com/patent/US20230351290A1/en",
        label: "US 2023/0351290 A1",
        text: "The published application describes programmable workflows for cloud communications and how a platform can manage changes to a workflow.",
      },
      {
        href: "/experiences/twilio-staff-software-engineer",
        label: "Flex platform engineering, 2020–2021",
        text: "In my staff role I worked on reducing recurring incidents in the same edge service before taking on its throughput as tech lead.",
      },
      {
        href: "/experiences/twilio-principal-software-engineer-2023",
        label: "Flex reliability, 2023–2024",
        text: "My next role covered how to keep parts of Flex running when a service it depends on is unavailable.",
      },
    ],
    technologies: [
      "Temporal",
      "Twilio Flex",
      "Execution Engine",
      "Edge Computing",
      "Performance Optimization",
    ],
    companyUrl: "https://twilio.com",
  },
  {
    id: "twilio-staff-software-engineer",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Staff Software Engineer",
    duration: "04/2020 – 09/2021",
    location: "San Francisco Bay Area",
    pageTitle: "Twilio Flex Plugins and Edge Reliability",
    description:
      "I built the Java API and TypeScript CLI for Twilio Flex Plugins and helped bring recurring incidents in the Flex edge service down to nearly zero.",
    achievements: [
      "I designed and built the Flex Plugins stack, from the Java API on the server to the TypeScript command-line interface developers used to deploy plugins.",
      "I owned the deployment pipeline for the Flex content delivery network (CDN).",
      "I brought incidents in the Flex edge service down from roughly one every two weeks to almost none through chaos testing, better observability and changes to the build and release process.",
      "I designed the game day format adopted across Flex to improve resilience and help junior engineers learn how the system behaves under stress.",
    ],
    contextTitle: "Releasing changes and rehearsing failures",
    context: [
      "A plugin lets a developer customize the Flex contact centre interface or change a workflow. Building both the API and the command-line tool meant working on both sides of a release. A developer runs a command on their machine, and the service on the other end has to handle the deployment and report the outcome.",
      "On the operations side, a game day gives engineers a chance to practise responding to a failure in a controlled setting. For example, if a dependency slows down, what would an engineer see first? Which signals could help them tell the difference between a slow dependency and a problem in the edge service itself?",
      "Those exercises give a new engineer a way to connect a symptom on a dashboard to the behaviour of the system behind it. They also expose gaps in the information available to the person investigating a problem.",
    ],
    related: [
      {
        href: "/experiences/twilio-senior-software-engineer",
        label: "Developer tools at Twilio, 2018–2020",
        text: "My earlier work on the company’s debugger and front-end deployment pipeline also dealt with finding problems and getting changes into production.",
      },
      {
        href: "/experiences/twilio-tech-lead",
        label: "Flex tech lead, 2021–2023",
        text: "I continued working on the edge service, this time scaling the volume of requests it could handle over a sustained period.",
      },
    ],
    technologies: [
      "Java",
      "TypeScript",
      "CLI",
      "Chaos Testing",
      "CI/CD",
      "CDN",
    ],
    companyUrl: "https://twilio.com",
  },
  {
    id: "twilio-senior-software-engineer",
    company: "Twilio",
    companyLogo: "/images/twilio.webp",
    position: "Senior Software Engineer",
    duration: "01/2018 – 04/2020",
    location: "San Francisco Bay Area",
    pageTitle: "Twilio Developer Tools and React",
    description:
      "I built two generations of Twilio’s debugger, led the move from jQuery to React and developed a shared pipeline for deploying front-end code.",
    achievements: [
      "I designed, built and shipped the second and third generations of Twilio’s company-wide debugger.",
      "I led the transition from jQuery to React and built the first version of a deployment pipeline that streamlined front-end releases across the company.",
      "I built an API Explorer from Twilio’s internal API definition. It launched in 2017, before this senior role, and continued operating without ongoing maintenance.",
    ],
    contextTitle: "Exploring an API and diagnosing a request",
    context: [
      "The API Explorer and the debugger answer questions that come up at different points in a developer’s day. Before writing an integration, a developer wants to know what an endpoint accepts. Once an application starts sending requests, the question becomes what happened to a particular request.",
      "An API definition already describes the operations a service offers and the parameters each one takes. Using that definition to build the Explorer meant the information a developer saw came from the same source as the API. It also avoided having to maintain a second, handwritten list of operations in the interface.",
      "The React migration involved another part of the developer experience. Once a team has changed an interface, it still needs a way to build and publish that change. My work covered both the application code that teams wrote and the shared process they used to release it.",
    ],
    related: [
      {
        href: "/experiences/twilio-staff-software-engineer",
        label: "Twilio Flex Plugins, 2020–2021",
        text: "I went on to build an API and a command-line tool for developers deploying their own customizations to a contact centre.",
      },
      {
        href: "/projects/twilio-signature-cli",
        label: "Twilio Signature CLI",
        text: "This small personal project generates Twilio signatures from the command line. It’s another example of a tool for someone testing an integration.",
      },
      {
        href: "/projects/personal-website",
        label: "This portfolio",
        text: "The site you’re reading is a separate example of my React work, with Next.js pages for individual roles and projects.",
      },
    ],
    technologies: [
      "JavaScript",
      "React",
      "jQuery",
      "API Design",
      "Debugging Tools",
      "Deployment Pipeline",
    ],
    companyUrl: "https://twilio.com",
  },
  {
    id: "icracked",
    company: "iCracked Inc",
    companyLogo: "/images/icracked.webp",
    position: "Junior Software Engineer",
    duration: "02/2015 – 05/2016",
    location: "Redwood City, USA",
    pageTitle: "Linux Diagnostic Devices at iCracked",
    description:
      "Our three-person team built a battery-powered diagnostic computer for field technicians. I worked on Linux, remote monitoring and software updates.",
    achievements: [
      "Our team designed and manufactured a system-on-chip computer with a battery, Wi-Fi, Bluetooth Low Energy 4.0 and Qi wireless charging.",
      "The first 200 devices sold out in two days, generating $50,000 in revenue.",
      "Our custom Linux system booted in 12 seconds, ten seconds faster than the Debian setup we compared it with.",
      "I built a dashboard for remote monitoring, over-the-air software updates and managing user access. I also built a secure tunnel from a local port to a public domain.",
    ],
    contextTitle: "From a cold start to a remote update",
    context: [
      "A field technician has to wait for a diagnostic computer to start before using it on a job. That made boot time a practical measure of the experience. Cutting ten seconds from startup saved time every time a technician powered up the device, without asking them to change how they worked.",
      "Once the computer was in the field, a different set of questions came up. How could someone check on a device without having it on their desk? How would the next software version reach it? Who should be able to manage it?",
      "The dashboard brought those tasks together. Remote monitoring gave us a view of devices away from the office. Over-the-air updates provided a way to deliver software to computers already in use. The tunnel let a service listen on a local port while someone connected to it through a public address.",
    ],
    related: [
      {
        href: "/experiences/twilio-senior-software-engineer",
        label: "Developer tools at Twilio, 2018–2020",
        text: "The next role covered in this portfolio moves from updating individual computers in the field to releasing web interfaces across an engineering organization.",
      },
      {
        href: "/projects/common-ground",
        label: "Common Ground",
        text: "I built an administrative interface for this event platform, too. There, the people using the software were staff and event hosts managing events and attendees.",
      },
    ],
    technologies: [
      "Hardware",
      "Linux",
      "SoC",
      "WiFi",
      "BLE",
      "Qi Charging",
      "Dashboard",
    ],
    teamSize: "3 engineers",
  },
];
