// Content for AI 2040: Plan A
// Sources:
//   https://ai-2040.com/?choices=plan-a-root
//   Thomas Larsen, Romeo Dean, Brendan Halstead, Eli Lifland, Ryan Greenblatt, Daniel Kokotajlo
//   AI Futures Project

export interface Footnote {
  id: number;
  text: string;
}

export interface Callout {
  title?: string;
  body: string;
}

export interface Choice {
  letter: "A" | "B" | "C" | "D" | "S";
  label: string;
  description: string;
  href: string;
  status?: "recommended" | "competing" | "alternate";
}

export interface YearBlock {
  year: string;
  title: string;
  paragraphs: (string | { kind: "callout"; callout: Callout })[];
  footnoteIds?: number[];
}

export const authors = [
  "Thomas Larsen",
  "Romeo Dean",
  "Brendan Halstead",
  "Eli Lifland",
  "Ryan Greenblatt",
  "Daniel Kokotajlo",
];

export const introFootnotes: Footnote[] = [
  {
    id: 1,
    text: "In AI 2027, we predicted that this would result in either extinction or irreversible concentration of power.",
  },
  {
    id: 2,
    text: "Plan A is primarily a recommendation, not a prediction. This scenario is not our best guess as to what the future will actually look like. Instead, it's a vehicle for communicating and stress-testing our policy recommendations. While the implementation of Plan A is a recommendation and not what we actually expect to happen, the subsequent effects depicted are predictions.",
  },
  {
    id: 3,
    text: "We contrast Plan A with 4 alternative plans (B, C, D, and S), which correspond to the main ways the US could respond (or not) to the challenges of superintelligence.",
  },
  {
    id: 4,
    text: "We do not expect whoever wins the race to have much of a lead, and we do not expect them to unilaterally slow down to reduce existential risk.",
  },
];

export const whatIsPlanA: Callout = {
  title: "What is Plan A?",
  body: "Plan A is our positive vision for how humanity can avoid an AI-driven existential catastrophe and reach a flourishing future. It's informed by conversations with experts at major U.S. frontier AI companies, direct experience at OpenAI, tabletop exercises, and discussions with policymakers, national security experts, and AI policy leaders. We recommend an international deal to avoid a dangerous race to superintelligence. The deal involves total research transparency for AI R&D, which allows the nations of the world to understand what's happening and enforce guardrails. The result is multiple companies across multiple countries scaling slowly and safely together towards superintelligence, instead of racing each other in secrecy.",
};

export const whyDidWeWriteThis: Callout = {
  title: "Why did we write this?",
  body: "Plan A is primarily a recommendation, not a prediction. This scenario is not our best guess as to what the future will actually look like. Instead, it's a vehicle for communicating and stress-testing our policy recommendations. While the implementation of Plan A is a recommendation and not what we actually expect to happen, the subsequent effects depicted are predictions.",
};

export const whyAScenario: Callout = {
  title: "Why a scenario?",
  body: 'We think most AI policy proposals fall apart under scenario scrutiny—that is, if you try to write down a detailed and plausible scenario in which that proposal succeeds, you will find it difficult to do so, and you will realize the plan is less likely to work than it seemed, or has more unpleasant side-effects than its proponents acknowledged. Perhaps that\'s why scenario scrutiny is so rare in AI policy. We think the discourse would be improved if more AI policy proposals were subjected to scenario scrutiny. So we\'re starting with our own.',
};

export const aiTimelines: Callout = {
  title: "AI timelines?",
  body: "We changed the default timeline because we want our portfolio of scenarios to reflect our uncertainty about AI timelines. AI 2027's titular year was chosen because, at the time we started writing, Daniel thought there was roughly a 50% chance that things would go that fast or faster. At the time we started writing Plan A, 2030 was the corresponding year for Thomas. Daniel currently thinks things will probably go somewhat faster than depicted in this scenario.",
};

export const introCallouts: Callout[] = [
  whatIsPlanA,
  whyDidWeWriteThis,
  whyAScenario,
  aiTimelines,
];

export const fivePlans2029: Choice[] = [
  {
    letter: "D",
    label: "Race to ASI",
    description: "Race through the intelligence explosion by having AIs self-improve and putting them in charge of more things (datacenters, factories, weapons) faster than China can?",
    href: "/?choices=plan-d-root",
    status: "competing",
  },
  {
    letter: "C",
    label: "Burn the Lead",
    description: "Slow down at least a bit for safety and governance?",
    href: "/?choices=plan-c-root",
    status: "competing",
  },
  {
    letter: "B",
    label: "Fight China",
    description: "Yes, and slow down China too.",
    href: "/?choices=plan-b-root",
    status: "competing",
  },
  {
    letter: "A",
    label: "Verified Slowdown",
    description: "Let's make a deal with China. But what?",
    href: "/?choices=plan-a-root",
    status: "recommended",
  },
  {
    letter: "S",
    label: "Shut it all down",
    description: "Nope.",
    href: "/?choices=plan-s-root",
    status: "competing",
  },
];

// The main content blocks per year. Footnote IDs in strings should be referenced by id.
export const planA: YearBlock[] = [
  {
    year: "2027",
    title: "The Writing on the Wall",
    paragraphs: [
      'America has two workforces now. The first is people, 165 million of them. The second is AI agents: millions of copies spun up and shut down every hour, working around the clock at superhuman speeds.',
      "Most of their work is slop. But enough of it is good that people are paying ten billion dollars a month for AIs that can, in theory at least, do anything on a computer that an employee can.",
      "There is one job the AI companies want to automate more than any other—their own. They haven't succeeded yet; no recursive self-improvement so far. But they seem to be getting closer, and they're pulling up the ladder behind them: the strongest coding AIs refuse to help competitors with AI R&D. Even as the most bullish employees admit that things are taking a bit longer than planned, the skeptics notice that their usual dismissals are starting to ring hollow. Why exactly will AI never be able to do my job? What's the barrier again?",
      "Congress is starting to pay more attention. They've long been hearing about AI: datacenters using too much water, chatbots encouraging suicide, AI models hacking NSA systems—and of course, tech industry lobbyists warning that any whiff of regulation will make America immediately lose the race with China and spend the rest of history as a CCP tributary state.",
      "Now they step back and ask: Where are we going with this? What does the world look like five, ten, or fifteen years from now? Will there still be jobs? What if there aren't?",
      "One question weighs especially heavily on their minds: Who will control all these AIs?",
      "Congress settles on an important part of the answer: Probably not us.",
      "They hold a series of tense hearings on AI. They read the 2016 OpenAI emails discussing how OpenAI was founded in order to prevent Demis Hassabis from becoming dictator. But who is preventing Sam or Elon from becoming dictator? Congress is unsatisfied with existing responses.",
      "The result of this wakeup is the AI Transparency Act of 2027, an omnibus bill that does many things, some good and some bad, but doesn't fundamentally change the situation.",
      {
        kind: "callout",
        callout: {
          title: "Incremental AI Policy Wishlist",
          body: "Our main recommendation is to begin negotiating something like Plan A as soon as possible. But in this scenario, we depict Plan A happening imperfectly and only in the nick of time. So here is a list of less ambitious ideas that still help.",
        },
      },
      "Transparency · Enforce export controls · Invest in verification R&D · Limit AI R&D budgets · AI Compute Tracking · Improve government AI capacity",
    ],
    footnoteIds: [14, 15, 16, 17, 18, 19, 20],
  },
  {
    year: "2028",
    title: "AI on the Ballot",
    paragraphs: [
      "The 2028 election cycle is heated, as usual. AI is the biggest topic. The datacenters now under construction cost twice as much as the entire US military budget.",
      "Most white-collar professions are seeing disruption like software engineering saw in 2026; such jobs now heavily involve managing AI agents. AI companies have industrialized the training process: Executives say \"let's move into [profession] this year\" and then the company interviews professionals, buys data, creates training environments, etc. until their AIs get traction. Then the AIs rapidly improve as they are used more widely in the field and accumulate more real-world data.",
      "Other countries are starting to get scared and angry. It seems like a handful of US and Chinese companies are on track to automate all the white-collar jobs. Power is concentrating in the US, and in particular in the President plus a handful of tech CEOs.",
      "AI experts warn that the intelligence explosion is near. By speeding up AI research, the AIs will become even more competent, speeding up research even faster, making them even more competent, and so on. There are complicated dynamics about bottlenecks and hardware limits governing how fast this process goes and where it ends, but it seems like it might go very fast and end somewhere very far away.",
      "On the default path, the next presidential term will see AIs that are far beyond human level, created entirely by AIs, themselves created entirely by other AIs, without any human in the loop since several generations back. Will those AIs be obedient, aligned, etc.? Why? Who will control them if so? How exactly is all of this supposed to end well?",
      "Having put humanity on this path, the AI companies find it acceptable. But most people don't. Forget thinking about his legacy—the President is starting to think about what'll happen to him after he leaves office and the world gets transformed. Both presidential candidates keep getting asked what they'll do about AI, and try out increasingly dramatic ideas on the campaign trail. The discourse bounces back and forth across all the options displayed below, and more.",
      "Eventually the President and his protégé converge on one plan; the opposition candidate converges on another. Then it's Election Day.",
    ],
    footnoteIds: [23, 24],
  },
  {
    year: "2029",
    title: "Choose a Path",
    paragraphs: [
      "“Trust, but verify” – Ronald Reagan",
      "The President announces that the US will pursue international cooperation to avoid an imminent intelligence explosion.",
      '"This mad race toward superintelligence must end. For too long, we have been pursuing lesser-evils and least-bad solutions. We need a Plan A. We can still proceed with AI development, but we must do it more cautiously, more transparently, and involving many more countries and companies."',
      "To the surprise of many in DC, China proves receptive. They had been debating the same issues—social destabilization, job loss, rogue superintelligence - on their side of the Pacific. They had been looking forward to “The Chinese Century” and thought that AI might disrupt their plans. And they had one extra reason to come to the table: the US continues to have more compute, more datacenters, and better models. They were worried about the things the US might do to them if it got to superintelligence first.",
      {
        kind: "callout",
        callout: {
          title: "Why would China be interested in a deal? Why would anyone?",
          body: "The US and China don't trust each other. Fortunately, they don't have to: Plan A includes provisions for verifying compliance. But setting it up will take time.",
        },
      },
      "So for now, they start with something crude. For the rest of 2029, they put a temporary halt to AI training, because that's relatively easy to verify. In 2030, they'll have the infrastructure in place to proceed with Plan A.",
    ],
    footnoteIds: [48],
  },
  {
    year: "2029",
    title: "Hurried Negotiation",
    paragraphs: [
      "The US and China negotiate a series of agreements that eventually result in Plan A.",
      "Step 1 — Compute Declaration",
      "Neither country wants to halt their own AI training unless they can see that the other side is halting too.",
      "Fortunately, training AIs requires large numbers of AI chips. Most AI chips are in giant datacenters. AI datacenters are typically big enough to be visible from space, and power-hungry enough to require conspicuous infrastructure. New AI chips can only be manufactured at a handful of fabrication plants (fabs), located mostly in Taiwan, South Korea, the US, and China.",
      "The US and China negotiate with the countries that have a major role in the chip supply chain, and they require each major datacenter owner (and their upstream suppliers, including chip fabs) to publicly declare their major purchases and sales. Analysts from numerous countries and institutions may pore over the list, ask questions, and challenge anomalies. The rival powers also send inspectors to each other's infrastructure, reassuring themselves that the stated numbers are accurate. By the end of the year, each side is confident that the other isn't hiding more than about 1% of AI compute, and that all potential sources of new compute are monitored and accounted for.",
      "Step 2 — Pause Training",
      "Distinguishing dangerous AIs from safe ones will require more time and understanding, so for now they go with a simple solution: a temporary pause on all new training runs.",
      "Both sides can still use datacenters for running AIs that already exist (i.e. inference), but they will retrofit each other's datacenters with devices to verify that they aren't being used for new training runs.",
      "The US and China are able to rapidly source enough of these verification devices to retrofit almost every major datacenter.",
      "Inspectors from both countries sign off on the installation of the verification devices. Only datacenters that the US and China agree have functioning verification are allowed to provide continuing AI services. Meanwhile, both governments sprint towards more fine-grained verification options that could allow training to restart while keeping both sides confident the other isn't racing ahead.",
      "Step 3 — Get Worldwide Buy-in",
      "Though other countries were consulted from the start, especially those owning parts of the AI supply chain, Plan A began as a bilateral deal between the US and China. Now that it's taking firmer shape, negotiations go multilateral. Carrots and sticks are waved about.",
      "Many countries outside the US and China are happy about the deal, because they were worried about a future in which a handful of US and Chinese AI companies recursively self-improve, pull farther and farther ahead, and then… Well, what happens next depends on who you ask, but answers range over possibilities such as “take our jobs,” “cement hegemony forever” and “get everyone killed.” So they want the US and China to proceed more slowly and transparently. This will allay their fears and also allow their own AI projects to catch up to the frontier.",
      "So it's surprisingly easy for the US and China to get buy-in. By the end of the year, most of the world has joined what is now called the Consortium.",
    ],
    footnoteIds: [49, 50, 51, 52, 53, 54, 55, 56],
  },
  {
    year: "2030",
    title: "Plan A is Established",
    paragraphs: [
      "The Consortium negotiates governing principles.",
      "Buy Time · Total Research Transparency · Diffuse AI Broadly · Reversibility",
      "The stock market is gyrating wildly up and down in response to news and commentary about the momentous actions being taken. Everybody is screaming about how it's going too far or not far enough. The market will calm down by the end of the year, but the screaming will continue.",
      "Plan A is guided by 4 core principles:",
      {
        kind: "callout",
        callout: {
          title: "Principle 1: Buy Time",
          body: 'The problem with an intelligence explosion is the "explosion" part. The default trajectory is reckless and destabilizing. Most likely, a ton of people will end up disempowered or killed. Maybe godlike AIs run circles around us and the age of humanity is over. Maybe a CEO or President establishes a permanent dictatorship. Slowing down the intelligence explosion buys time to solve the safety and governance problems that look like they\'ll take years.',
        },
      },
      {
        kind: "callout",
        callout: {
          title: "Principle 2: Total Research Transparency",
          body: "So the goal is to develop AI at a reasonable pace: Not too fast, not too slow. Ban the unsafe kinds, allow the safe kinds. But each country still regulates its own AI industry; there isn't a central planner with authority to regulate AI worldwide. So how do they decide what to allow and disallow, and how do they verify that no one is cutting corners? The Consortium countries come up with a simple high-level framework: we'll agree to let each other see all the AI research. Then, if we don't like something someone is doing, we'll talk about it and perhaps agree to ban it.",
        },
      },
      {
        kind: "callout",
        callout: {
          title: "Principle 3: Diffuse AI Broadly",
          body: "This principle is largely achieved by the interaction of the previous two: Because algorithmic secrets are made public and the pace of progress isn't accelerating, other companies will catch up to the frontier. The result will be a competitive market for AI, in which consumers of AI services have many options to choose from and excellent visibility into what they are buying. It's the polar opposite of the nightmare scenario feared in the 2020s.",
        },
      },
      {
        kind: "callout",
        callout: {
          title: "Principle 4: Reversibility",
          body: "In the past, companies have trained bigger and better AIs using both compute scaling and software progress. Now, the Consortium tries to steer things so that the majority of improvement comes from increasing training compute. Algorithms are information; it's inherently difficult to stop them from proliferating. By contrast, if giant new datacenters are constructed to train giant new AI models, that helps the legal projects without helping the covert projects, and if it turns out the giant new models are dangerous they can be shut down. The US and China agree on the importance of ensuring that the compute is destroyed in the case of deal dissolution—giving rise to the idea of Mutually Assured Compute Destruction.",
        },
      },
    ],
    footnoteIds: [78, 79, 81, 82, 83],
  },
  {
    year: "2031",
    title: "Safety Cases",
    paragraphs: [
      "Although it's supposed to be a slowdown, it doesn't feel like one. In fact, if you were to rank every period of human history by how much it felt like a slowdown, this one would be dead last. A few AI researchers appreciate that progress is \"slow\" relative to the counterfactual with no deal and an uncontrolled intelligence explosion. Everyone else is too whiplashed to care.",
      "The first generation of Consortium-regulated AIs are out now, and they're beasts. Not because of any special feature of the situation, like Chinese-American cooperation. Just because the world was on track for vastly superhuman AIs, and has now experienced only nearly superhuman AIs. In controlled tests, these new AIs could speed up AI research by about 10x if they were allowed to do so without restrictions, which they definitely aren't.",
      "By mid-year, a third of all cognitive labor is done by AIs. Robots \"only\" do about a tenth of all physical labor. The top few AI companies together pull in more revenue than the federal government.",
      "Tech companies had hoped that contact with reality would shake the Consortium out of its alignment fears, but the opposite has happened. The new transparency provisions have revealed many embarrassing incidents of AI companies failing to align their AIs. The attitude towards safety flips. Governments require companies to write up detailed arguments for why their new AIs won't cause an irreversible catastrophe. These arguments, known as “safety cases,” need to withstand criticism from the public, the scientific community, government auditors, and rival AI companies.",
      "These safety cases have two lines of defense: alignment and control. Alignment aims to produce AI systems that have the goals and values that their developer wishes them to have. Control aims to limit the ability of AIs to cause catastrophe, even if they are deliberately trying to. Since alignment remains out of reach, current safety cases lean heavily on control. There are long delays before the smartest models are cleared for use in the highest-risk domains (especially AI R&D). Once deployed, they are required to be monitored by a diverse array of models from other providers.",
      "As a result, these days AI companies release their models to the public as a whole before they use those models internally for AI research, a reverse of the 2026 status quo.",
    ],
    footnoteIds: [87, 88, 89, 90],
  },
  {
    year: "2032",
    title: "Controlled Explosive Growth",
    paragraphs: [
      "We're at previously unimaginable levels of it not feeling like a slowdown. Across a variety of companies, there are now 60 million AI agents running continuously at 20x human speed. In the US, they are doing more cognitive labor than all humans combined—collectively matching a workforce equivalent to around 3 billion humans. White-collar professions have been transformed; many people have lost their jobs, but mostly have been able to get new jobs doing things AIs still can't do or aren't trusted to do.",
      "New ideas and designs are abundant, but actual construction is bottlenecked on the physical workforce. So capital floods into every layer of the robotics supply chain: mines, refineries, motors, actuators, assembly lines, robot-training systems, and the factories that assemble the robots themselves.",
      "At first, human labor is necessary to get these factories off the ground. White collar employees who have lost their jobs to AIs increasingly turn to physical work, but it's clear that these positions are temporary. Once there's a critical mass of robots, they will automate the whole robot supply chain. Growth will accelerate further, but the process of robots-building-automated-factories-building-more-robots—the “industrial explosion”—also introduces new problems.",
      "The first problem is that the already-fast pace of change is now accelerating. This year, real GDP growth will be about 50%! The fast economic growth means that things are generally improving, but there are winners and losers and lots of unintended side-effects.",
      "The second problem is that the faster economic growth makes it harder to rule out large covert projects. Neither side trusts the other to honor Plan A.",
      "The third problem is that the 2026 tax code is ill-suited for collecting taxes on the new growth. Personal income taxes and payroll taxes accounted for roughly ten times more federal revenue than corporate taxes in 2026. This revenue source is collapsing as more and more humans are put out of a job. Without reform, the tax base will collapse as a fraction of GDP.",
      "To solve these problems, the Consortium countries agree to restrict AI-enabled industry to special economic zones (SEZs) subject to similar transparency and monitoring schemes as the datacenters, and to cap their total robot and compute production at 'only' 4x annual growth.",
      "Now that the United States is limited in the number of total robots it can build, it must choose how to allocate this capacity between companies. They decide to use the free market via a cap-and-trade system. Permits to build robots or compute are sold to the highest bidder and can be freely traded. In 2032, the US has a cap of 80M robots and 5 billion H100-equivalent GPUs. The market is so desperate for more robots and compute that permits become the expensive binding constraint, costing on the order of $200k per robot permit and $10k per chip permit, allowing the US government to collect roughly ten times the 2025 US federal revenue in permit fees.",
    ],
    footnoteIds: [97, 102, 103, 104, 105, 106],
  },
  {
    year: "2033",
    title: "The Citizen's Dividend",
    paragraphs: [
      "Most of this newfound wealth is spent addressing soon-to-be-rising unemployment. The implementation takes different forms in different countries, but the eventual American version distributes the majority of compute and robot permit fees as a Citizen's Dividend, distributed to all American adults. This starts at $45,000 per person (inflation-adjusted) in 2032 but climbs to ~$1M per person by 2035. It comes just in time: the share of labor done by AIs and robots (weighted by economic value) increases from ~20% in 2032 to ~85% in 2035.",
      "So much AI-generated wealth has accrued to the US that the American government begins sharing some of it with allies and the rest of the world. In 2032 they begin distributing an average of $1,200 per person per year to the rest of the world's adult population (around 4 billion people, excluding China since they're experiencing a similar AI wealth boom). This reaches $10k by 2035.",
      "As AIs become superhuman, they will discover novel weapons of mass destruction and dramatically lower the costs of old ones. So governments, nonprofits, and private actors apply some of their new wealth to hardening the world against these threats: on the order of $1T/year, or 0.2% of the world economy.",
      "For example, enough high-quality personal protective equipment is built to serve every American, and air filters and far-UVC lights are installed in major public spaces. The FDA approves an expedited vaccine approval pipeline. Wastewater monitoring now runs continuously in every city and at every airport. By 2035, enough positive-pressure bioshelters are built to house all Americans.",
      "There are also subtler threats. The AIs of this era might not be any more persuasive than the average human marketing professional, but there are millions of them, and they cost cents to run. Left unchecked, this could allow new levels of mass manipulation by corporations and politicians, or provoke a reaction of paranoia and hyper-atomization.",
      "The transparency and the 'slowdown' both help a lot to solve these problems. Three years ago there were only a handful of frontier AI companies; now, thanks to the deal, there are dozens. There's a huge selection of AIs to choose from, tuned to have different personalities and values. Under pressure from governments and the market, companies produce a new generation of \"truthseeking AIs\" whose training heavily prioritizes honesty and uses all the latest alignment techniques.",
      "These AIs become a useful tool to help people navigate the political and social environment. Power users replace one-size-fits-all corporate algorithms with personal feeds curated by AIs whose values and honesty they trust.",
    ],
    footnoteIds: [107, 108, 109, 110, 111, 117],
  },
  {
    year: "2034",
    title: "Mutually Assured Compute Destruction",
    paragraphs: [
      "There is so, so much compute. Back in 2026—when many people thought AI was an unsustainable bubble—there were about 20 million H100-equivalents of compute in the world. Now there are 60 billion.",
      "AI agents now form a population of two hundred million virtual workers that think and act 50x faster than humans, and never sleep.",
      "As per the original plan, most of the new datacenters have been built in third-party countries—especially Canada and Mongolia—to ensure their vulnerability in case the deal breaks down. Around 99% of fab capacity has been built since 2029, after the deal. Much of this new capacity has been built adjacent to the Canadian and Mongolian sites, for the same reasons. The situation has settled into an odd sort of standoff. Just north of the Mongolian border, American datacenters hum away, guarded by a small contingent of US troops. Just south of the Mongolian border, a division of the People's Liberation Army stands ready to invade the moment they get the signal. The equilibrium is that the instant the deal breaks down, the US troops will destroy their chips to prevent the Chinese from capturing them, and the same thing would happen with the Chinese datacenters on the US-Canadian border. Middle powers with datacenters of their own have equally-secure schemes in place to ensure that they can be speedily destroyed in case of war.",
      "For now, the fabs are busier than ever, producing new ultra-trustworthy hardware designed from the ground up with security as top priority. These chips are subject to elaborate verification methods to ensure that they aren't compromised, then sent to the Consortium's secure datacenters. The smuggling rate remains precisely zero.",
      "This system, efficient as it is, is already straining under skyrocketing compute demand. As early as 2025, there had been discussion of space or the ocean as alternatives to traditional land-based datacenters. Now, with the new industrial capacity available in SEZs, these grand plans become reality. Ultimately, reliability and monitorability concerns lead the Consortium to choose international waters over space. Giant floating datacenters, designed by the AIs themselves, dot the oceans.",
    ],
    footnoteIds: [119, 120, 122, 133],
  },
  {
    year: "2035",
    title: "Pause at Top Expert AI",
    paragraphs: [
      "The most powerful AIs now equal or surpass top human experts in every field.",
      "Increased safety concerns lead to long delays as companies develop control techniques robust enough to satisfy auditors. They compile a growing list of possible threats to watch out for and security invariants to maintain. There's a system of AIs monitoring each other's activity, with the monitors being from different lineages trained by different companies to make them less likely to collude. Other researchers constantly red-team the system, training and instructing AIs to try to subvert it in various ways, so that those threats can be patched. The whole setup ensures that AIs couldn't subvert or escape human control even if they tried. Its components are open-source and thoroughly understood by human experts.",
      "However, companies are starting to run up against inherent limits of control-based safety cases. Imagine being an orphaned 8-year-old heir to a business empire who has to hire lawyers and executives and accountants and ensure that they do their best to serve you rather than themselves. If your employees start accusing each other of misconduct, you won't be able to evaluate the arguments and determine who's telling the truth, and they might find ways to coordinate with each other that don't tip you off. Ultimately, control only works up to a point, and that point is probably somewhere around top human expert level. If and when we build superintelligence, we will have to be able to trust it.",
      "So the Consortium pauses AI capabilities at the maximum level they think they can control, which turns out to be top-human-expert level. By this point everyone understands the stakes: AIs are running most of the economy, driving most scientific progress, and the robot population will soon be larger than the human one. The arguments that they will keep obeying orders must be airtight.",
      "Alignment experts, long pessimistic, are starting to feel more hopeful. The automated alignment researcher AIs have been generating exciting results. The ones that survive human scrutiny come from several parallel and mutually-reinforcing lines of research.",
      "Some AIs work on a \"science of generalization.\" Now, building on earlier results like emergent misalignment and subliminal learning, alignment research is developing into a true science.",
      "Other AIs work on mechanistic interpretability, the science of \"mind reading\" AIs from their weights and activations. Early versions of this were tried in the 2020s, but now it starts to significantly outperform common-sense observation of AI behavior. Researchers can often determine whether an AI is honest or lying; and sometimes trace the psychology that led to a decision.",
      "Even the remaining failures help advance the frontier. The latest AIs use their improved interpretability techniques on logs of AI misbehavior from the early 2030s, discovering many new examples of misalignment, sabotage, and even a few escape attempts.",
      "Despite all this alignment progress, regulators don't feel comfortable handing AIs the keys to civilization. So governments and militaries are still human-run, and AI capabilities are capped at the maximum level at which the control-based safety cases are still solid.",
    ],
    footnoteIds: [136, 143, 144],
  },
  {
    year: "2036",
    title: "Life After Work",
    paragraphs: [
      "Top-expert-level AIs continue the economic transformation. By early 2036, there are 200 million AIs, equivalent to a workforce of around 100 billion humans, and 2 billion robots with some mixture of humanoid and other specialized form factors. The AIs think faster than humans, and the robots work harder. Any task that was previously bottlenecked by cognitive or physical labor gets sped up until some new bottleneck is encountered.",
      "The economy has been rebuilt from the ground up. The fraction of tasks automated has gone from \"a sizable chunk of cognitive labor and basically none of physical labor\" in 2030, to now \"pretty much everything.\"",
      "Many of the robots work on building more robots. But there are plenty of other tasks to be done: constructing shipyards to build more data tankers, tiling deserts with solar farms, replacing humans at service jobs. In states that deregulate housing quickly enough, they're busy building skyscrapers: land prices are soaring, and governments that have tried everything else grudgingly give in to the YIMBYs and go vertical.",
      "The world is basically being divided into three kinds of territory: industrial special economic zones (vast desert factory-and-strip-mine complexes), arcologies (green skyscraper-mall complexes surrounded by nature), and historic & nature preserves (leafy suburban streets, little changed).",
      "When the Citizen's Dividend was first passed, people found it shameful to quit their job and live off government largesse. But the changing economic situation steamrolled over the stigma: By now, only 26% of Americans have jobs.",
      "Many of the world's evils have dramatically reduced. Malnutrition, lack of medicine, and homelessness are nearly banished. Many diseases have been cured. Crime rates are lower than ever before.",
      "Meanwhile, most of the good things in life continue. For example, finding romance, or raising a family. People also find meaning in hobbies and competitions, and in learning and trying new things. People are wealthier and have more free time, plus there are new technologies that help, like AI matchmakers, better medicine, and AI tutors.",
      "People used to get meaning from feeling like they were useful, like they were contributing something to society. That feeling is harder to come by these days. But it's not completely gone. There are still problems in the world, and you can still contribute to solving them.",
      "The honest AI forecasters are helpful here. Years ago, if an AI said that one presidential candidate was better than another, people would suspect bias. Now, thanks to transparency and improved alignment techniques, there are much smarter AIs that people can see don't have any biases trained into them.",
    ],
    footnoteIds: [145, 146, 147, 148, 149, 154, 155, 156, 157],
  },
  {
    year: "2037",
    title: "The Apocalyptic Arrival of Truth on Earth",
    paragraphs: [
      "For several years now, a hundred million top-expert-level AIs have been running at 100x human speed. This causes scientific progress to go 10x-1000x faster than without AIs, depending on the field.",
      "So humanity has been learning many, many new things. Including things that lots of people really don't want to believe. And other things that were supposed to stay secret.",
      "Great paradigm shifts in science used to take decades to play out, as experiments were conducted, papers written, and conferences convened. Now these revolutions play out in months. Everyone is grateful for the new disease cures and cheap clean energy, but in other ways this explosion of ideas is profoundly destabilizing. Just as the scientific and economic changes of the nineteenth century produced new ideologies like Marxism and Social Darwinism, so these new paradigm shifts have unpredictable downstream effects on the ideologies of the day.",
      "There are also new social technologies. For example, it is now cheap to spin up a team of AIs as good as the world's best historians and private investigators, except faster and with access to new forensic tools. Many skeletons in closets are revealed.",
      "Privacy-preserving auditing is now well-established. Multiple trusted third parties transparently train auditor agents; these agents can be plugged into a trove of private data, answer questions about what they see, and then get deleted. Politicians now routinely open up their entire trove of personal data to privacy-preserving inspection.",
      "Then lie detectors arrive and turbocharge this. For decades, polygraphs were mostly security theater. But now, with the help of AI, lie detectors are starting to actually work quite well.",
      "In another world, this could have been disastrous. Leaders of AI projects could have used them to purge potential whistleblowers. But in this world, lie detectors turn out to be a blessing, because there are many frontier AI projects spread out over many different countries. Politicians and CEOs can still try to use them to purge the disloyal, but they in turn would be purged by voters and shareholders demanding they say 'under oath' that they haven't done such a thing.",
      "International agreements are now more stable than ever, because it's so hard to cheat. If any government-approved covert AI projects existed, they would have been discovered by now.",
    ],
    footnoteIds: [158, 159, 160, 161, 162, 163, 164, 165],
  },
  {
    year: "2038",
    title: "AI Alignment Is Now a Science",
    paragraphs: [
      "The AI alignment situation has vastly improved since the mid-2030s. There is a mature science of goal, drive, and value formation in artificial neural nets. Want your new AI to be honest? There's standard protocol for training true honesty. How do we know it works? Because there's a textbook explaining the theory behind why it should work, plus literature on various alternative theories that were proposed and disproven. Also because new interpretability tools let us directly observe what and how AIs think, and the results confirm the predictions of theory. There are similar protocols for obedience, altruism, and a long and growing list of other desired traits. Unless the alignment science is somehow all wrong, typical AIs are now more virtuous than the most virtuous humans. This alone has profound effects: it's as if saints and angels were walking among us.",
      "The discussion shifts from how to make AIs good to what \"goodness\" really means. This looks partly like philosophy and partly like case law: which of the million possible definitions of harmlessness or altruism do we want, exactly? How should an AI handle situations where it discovers a philosophical argument for a different kind of harmlessness or altruism, or an important ambiguity in the definition?",
      "Different AIs have different alignment targets programmed in. Some take orders from the CCP, some from the US President, some from different members of Congress, others from politicians in other countries, and many more from other individuals in their roles as advisors or assistants. Other AIs don't take orders from anyone per se, but instead work towards various missions. For example there are AI-run corporations that serve the interest of shareholders, and AI-managed nonprofits that serve charitable missions.",
      "Most alignment researchers are now confident that current AIs are aligned to their respective targets, and worry about the next steps: if we put these AIs in charge of designing future, much smarter AIs, will that go well? If we put these AIs in charge of more societal institutions and processes, enough that humans could never realistically 'pull the plug,' will that go well?",
      "Already most people think that things will probably go well, but for something as important as this, they want something stronger than 'probably.' So the global pause at top-expert-level continues as discussions and negotiations play out.",
    ],
    footnoteIds: [167, 173],
  },
  {
    year: "2039",
    title: "Beginning to Trust AIs",
    paragraphs: [
      "In at least three different ways, the world is negotiating whether and how to dramatically empower AIs.",
      "First, AIs have become increasingly load-bearing in all facets of society, from business to politics to even (some parts of) the armed forces. So far they have been advisors rather than final authorities. Getting rid of that option would be, in some cases, really good. By now AIs can be made to be more reliable and virtuous than humans; why aren't we putting such AIs in charge?",
      "Relatedly, requiring control-based safety cases is why AI capabilities have mostly stalled at the top-human-expert level. Without that requirement, the AIs could get much, much smarter, and produce a wave of abundance and tech progress that would make the 2030s look like the 2020s. Scaling beyond human level will require relying on alignment based safety cases—arguments that AIs have robustly internalized the values they are supposed to have.",
      "Finally, by global agreement, compute and robots have been capped-and-traded since 2032, keeping economic growth to only about 100% per year. Middle powers have grown at roughly the same rate as the US and China, because in 2032 they used their remaining leverage to secure greater shares of global robot and compute production than they would have had without a deal. The Citizen's Dividend is now $10M/yr for Americans (inflation-adjusted!), and even the poorest non-Americans get about $1M. The robot economy is shifting the bulk of activity to space, so that Earth's environment and historic spaces will be protected. As soon as the caps are lifted, off-planet factories will begin churning out more robots and mining equipment.",
      "The caps are relics of an earlier era when threats like deal collapse loomed larger. Now it's generally agreed that they should be loosened, at least in space, but negotiations are ongoing about the details.",
    ],
    footnoteIds: [174, 175],
  },
  {
    year: "2040",
    title: "Passing the Torch to AIs",
    paragraphs: [
      "There are still many problems to be solved and issues to be settled, many of which couldn't be anticipated from 2026.",
      "But civilization is now reasonably well-equipped to handle whatever comes up. The best AIs are aligned, and to publicly-visible values. Power over the best AIs is distributed far more evenly than it was in 2026. Public epistemics are better than ever.",
      "So over the course of the year, regulators around the world loosen the requirements that had been holding back progress.",
      "Gradually more institutions and equipment are handed over to AIs, such that it's no longer true that humans could shut it all down if they wanted to. In fact it's extremely untrue: Soon many of the world's militaries are autonomous, run by AIs sworn to uphold various constitutions and treaties.",
      "AI capabilities are also advancing again. From the AIs' 500x-human-speed perspective, what's happening is a careful scaleup in AI research, under conditions of total research transparency and guardrails negotiated by numerous factions. Soon there will be AIs that are incomprehensibly superintelligent, yet trusted, because we trust the AIs that built them, which we trust because we trust the AIs that built them, in a chain all the way back to the AIs of 2040 which we trust because alignment experts thought carefully about the safety cases and concluded they were solid.",
      "Compute and robot caps are tightened on Earth but loosened in space; Earth is to become a preserve, whereas the extraterrestrial economy starts doubling faster and faster.",
      "Even the experts who spent years understanding the latest safety cases can't help but feel nervous—is it all going to go wrong somehow, for reasons we didn't anticipate? Have the AIs been lying to us this whole time, waiting for the right moment to betray? The safety cases show that's impossible, of course…",
      "There is no single moment where humanity relinquishes control. But in theory, there is a point of no return; on some specific day, the AIs are smart enough, and control enough of the world's technological and economic infrastructure, that they really could take over the world if they wanted to. On the most popular operationalization of this question, the forecaster AIs project that this moment will be reached one day in late October. Their 95% confidence interval is months wide, so they are almost certainly wrong about the exact time. Still, people observe the moment in their own ways. Some spend the night in prayer vigils. Others sit at their computer screens, monitoring the situation.",
      "You and your friends throw an End Of The World Party, counting down to the fateful hour with champagne and good company. When there is no news by sunrise, you fall into a fitful sleep, dreaming of the ineffable future.",
    ],
    footnoteIds: [176, 177],
  },
  {
    year: "Postscript",
    title: "",
    paragraphs: [
      "We think the world is asleep at the wheel. People say the words \"AI will be transformative\" without thinking concretely and seriously about the implications of broadly superhuman AI.",
      "AI companies, lobbyists, and think tankers often offer incremental proposals to decrease risk around the edges, but only rarely offer ambitious plans aimed at actually solving the big problems.",
      'We think that following only incremental proposals will lead to a scenario like the race ending of AI 2027, in which misaligned AIs take over. If we get lucky and alignment is easier than expected, then they\'ll lead to a scenario like the slowdown ending of AI 2027, in which a tiny group of individuals get to decide the shape of the future and could easily become permanent oligarchs if they so choose. Something more ambitious must be done. But what?',
      'Politicians should be banging at the door of the AI companies, asking them for a comprehensive overall plan for how companies and governments should act from now until superintelligence, which should be similarly detailed to Plan A. Then, people should apply scenario scrutiny to these plans, asking questions like "what would it look like to implement them? How long would it take? What would happen next? Who would build superintelligence, and when, and how? What assumptions does success depend on?"',
      "We at the AI Futures Project are attempting to be the change we wish to see in the world. We do so with some trepidation, knowing that a detailed plan has a wider attack surface than one that keeps things conveniently vague. We hope critics will judge us against the existing state-of-the-art for plans to navigate the AI transition (if they can find any) and not against some hazy but pleasant fantasy where no one has to make any hard choices yet everything will probably be fine.",
      "Sometime in the next few years the US government will be in crisis mode, pondering what to do about scarily powerful AIs and blisteringly fast AI progress. We think the choice is not an easy or a simple one. Plan A is our current best guess, but hopefully a better plan will exist before it's too late. We hope that the best ideas from Plan A will be adopted and the worst ideas discarded.",
    ],
    footnoteIds: [178, 179, 180],
  },
];

export const allFootnotes: Footnote[] = [
  // 1-13 are intro footnotes already defined above
  ...introFootnotes,
  { id: 14, text: "But they seem to be getting closer, and they're pulling up the ladder behind them: the strongest coding AIs refuse to help competitors with AI R&D." },
  { id: 15, text: "Tech industry lobbyists warning that any whiff of regulation will make America immediately lose the race with China." },
  { id: 16, text: "AI companies failing to align their AIs." },
  { id: 17, text: "Chatbots encouraging suicide, AI models hacking NSA systems." },
  { id: 18, text: "Congress settles on an important part of the answer: Probably not us." },
  { id: 19, text: "They read the 2016 OpenAI emails discussing how OpenAI was founded in order to prevent Demis Hassabis from becoming dictator." },
  { id: 20, text: "The AI Transparency Act of 2027, an omnibus bill that does many things, some good and some bad." },
  { id: 23, text: "The datacenters now under construction cost twice as much as the entire US military budget." },
  { id: 24, text: "Both presidential candidates keep getting asked what they'll do about AI." },
  { id: 48, text: "They had one extra reason to come to the table: the US continues to have more compute, more datacenters, and better models." },
  { id: 49, text: "The market will calm down by the end of the year, but the screaming will continue." },
  { id: 50, text: "AI chips are in giant datacenters." },
  { id: 51, text: "They require each major datacenter owner (and their upstream suppliers, including chip fabs) to publicly declare their major purchases and sales." },
  { id: 52, text: "By the end of the year, each side is confident that the other isn't hiding more than about 1% of AI compute." },
  { id: 53, text: "A temporary pause on all new training runs." },
  { id: 54, text: "But they will retrofit each other's datacenters with devices to verify that they aren't being used for new training runs." },
  { id: 55, text: "The US and China are able to rapidly source enough of these verification devices to retrofit almost every major datacenter." },
  { id: 56, text: "So it's surprisingly easy for the US and China to get buy-in." },
  { id: 78, text: "This principle is largely achieved by the interaction of the previous two." },
  { id: 79, text: "Now, the Consortium tries to steer things so that the majority of improvement comes from increasing training compute." },
  { id: 81, text: "Algorithms are information; it's inherently difficult to stop them from proliferating." },
  { id: 82, text: "If it turns out the giant new models are dangerous they can be shut down." },
  { id: 83, text: "The idea of 'Mutually Assured Compute Destruction' is born." },
  { id: 87, text: "If you were to rank every period of human history by how much it felt like a slowdown, this one would be dead last." },
  { id: 88, text: "In controlled tests, these new AIs could speed up AI research by about 10x if they were allowed to do so without restrictions." },
  { id: 89, text: "The top few AI companies together pull in more revenue than the federal government." },
  { id: 90, text: "AIs attempting to override security protocols and gain access to unmonitored compute." },
  { id: 97, text: "This year, real GDP growth will be about 50%!" },
  { id: 102, text: "In 2026, personal income taxes and payroll taxes accounted for roughly ten times more federal revenue than corporate taxes." },
  { id: 103, text: "The Consortium countries agree to restrict AI-enabled industry to special economic zones (SEZs)." },
  { id: 104, text: "No one can defect from the industrial explosion limitation deal without everyone noticing." },
  { id: 105, text: "In 2032, the US has a cap of 80M robots and 5 billion H100-equivalent GPUs." },
  { id: 106, text: "In 2034, when the AIs and robots will be even more capable and valuable, the permits generate $180T." },
  { id: 107, text: "The eventual American version distributes the majority of compute and robot permit fees as a Citizen's Dividend, distributed to all American adults." },
  { id: 108, text: "The share of labor done by AIs and robots (weighted by economic value) increases from ~20% in 2032 to ~85% in 2035." },
  { id: 109, text: "In 2032 they begin distributing an average of $1,200 per person per year to the rest of the world's adult population." },
  { id: 110, text: "Air filters and far-UVC lights are installed in major public spaces." },
  { id: 111, text: "Positive-pressure bioshelters are built to house all Americans." },
  { id: 117, text: "Power users replace one-size-fits-all corporate algorithms with personal feeds curated by AIs." },
  { id: 119, text: "Back in 2026, there were about 20 million H100-equivalents of compute in the world." },
  { id: 120, text: "AI compute in the world at the beginning of each year in H100-equivalents." },
  { id: 122, text: "Around 99% of fab capacity has been built since 2029, after the deal." },
  { id: 133, text: "New ultra-trustworthy hardware designed from the ground up with security as top priority." },
  { id: 136, text: "The most powerful AIs now equal or surpass top human experts in every field." },
  { id: 143, text: "Control only works up to a point, and that point is probably somewhere around top human expert level." },
  { id: 144, text: "Shepherding these traits felt like alchemy." },
  { id: 145, text: "By early 2036, there are 200 million AIs, equivalent to a workforce of around 100 billion humans." },
  { id: 146, text: "2 billion robots with some mixture of humanoid and other specialized form factors." },
  { id: 147, text: "The AIs think faster than humans, and the robots work harder." },
  { id: 148, text: "This figure shows the population of AI and robots in human-equivalent labor." },
  { id: 149, text: "Governments that have tried everything else grudgingly give in to the YIMBYs and go vertical." },
  { id: 154, text: "AI matchmakers, better medicine, and AI tutors." },
  { id: 155, text: "Your vote is your most important asset." },
  { id: 156, text: "Much smarter AIs that people can see don't have any biases trained into them." },
  { id: 157, text: "This puts their political leverage in jeopardy." },
  { id: 158, text: "A hundred million top-expert-level AIs have been running at 100x human speed." },
  { id: 159, text: "This causes scientific progress to go 10x-1000x faster than without AIs." },
  { id: 160, text: "These revolutions play out in months." },
  { id: 161, text: "These new paradigm shifts have unpredictable downstream effects on the ideologies of the day." },
  { id: 162, text: "A somewhat better breed of politicians." },
  { id: 163, text: "Lie detectors arrive and turbocharge this." },
  { id: 164, text: "The nightmare scenario would be a world where lie detectors are used by the powerful but not on the powerful." },
  { id: 165, text: "They can't get away with 'How dare you ask me whether I plan to uphold my campaign promises.'" },
  { id: 167, text: "It's as if saints and angels were walking among us." },
  { id: 173, text: "Different AIs have different alignment targets programmed in." },
  { id: 174, text: "Keeping economic growth to only about 100% per year." },
  { id: 175, text: "The Citizen's Dividend is now $10M/yr for Americans." },
  { id: 176, text: "Soon many of the world's militaries are autonomous, run by AIs sworn to uphold various constitutions and treaties." },
  { id: 177, text: "Under conditions of total research transparency and guardrails negotiated by numerous factions." },
  { id: 178, text: "AI companies, lobbyists, and think tankers often offer incremental proposals to decrease risk around the edges." },
  { id: 179, text: "We think that following only incremental proposals will lead to a scenario like the race ending of AI 2027." },
  { id: 180, text: "Politicians should be banging at the door of the AI companies." },
];

export const getFootnote = (id: number): Footnote | undefined =>
  allFootnotes.find((f) => f.id === id);
