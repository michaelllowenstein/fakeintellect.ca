/**
 * Bundled editorial content. No API, database or runtime asset request is needed.
 * Edit the Markdown content here and rebuild the Angular client to publish changes.
 * Source: FakeIntellect AI essays content patch.
 */
import type { Post, PostSummary } from '@fakeintellect/types';

export const LOCAL_ESSAYS: readonly Post[] = [
  {
    "id": "local-before-you-ask-ai-to-write-another-line-of-code",
    "slug": "before-you-ask-ai-to-write-another-line-of-code",
    "title": "Before You Ask AI to Write Another Line of Code, Learn What the Code Actually Does.",
    "subtitle": "The faster the tools become, the more important the fundamentals become.",
    "excerpt": "AI can generate software quickly. Understanding correctness, failures, data, and systems remains our responsibility.",
    "content": "We are entering an era in which someone can produce a functioning application without being able to explain much of the application they have produced.\n\nThat should make us curious. It should also make us uncomfortable.\n\nI use AI development tools. I see their value. I am not interested in turning a practical engineering discussion into a nostalgic argument about whether typing code by hand is somehow morally superior.\n\nBut I do think we are making a serious mistake when we treat the ability to produce software as equivalent to the ability to engineer it.\n\nThose are related skills. They are not the same skill.\n\n## A Generated Solution Is Still Your System\n\nSuppose an assistant produces an API endpoint. The code compiles. A request succeeds. The demonstration looks good.\n\nWhat happens when the input is malformed? When two requests update the same record? When the database connection disappears halfway through the operation? When authorization is checked in the frontend but not the backend? When a query becomes slow at a million rows instead of a hundred?\n\nThe model is not the person who will be paged when a deployment fails. The generated code will not explain its own architectural trade-offs when the next developer inherits it.\n\nWe need to know what the code is doing.\n\nNot every instruction at the machine-code level, and not every implementation detail of every dependency. But enough to reason about correctness, failure, performance, security, and maintenance.\n\nWithout that foundation, the assistant can make us productive in the narrowest possible sense: we produce more artifacts, faster, while becoming less capable of evaluating them.\n\n## The Basic Skills Are Not Optional\n\nI would start with a deliberately unglamorous list.\n\n**Data structures and algorithms.** Not because every developer spends the day implementing balanced trees, but because complexity and representation determine what software can do efficiently.\n\n**Operating systems and processes.** Know what a process is, how the environment is passed to it, why permissions matter, how files and sockets behave, and what your application actually depends on to start.\n\n**Networking.** Understand the difference between a DNS failure, a TLS failure, an HTTP error, and an application error. Learn what happens between the browser and the server instead of treating the network as an invisible tunnel.\n\n**Databases.** Write SQL. Understand transactions, indexes, constraints, joins, and query plans. Know why data integrity belongs in more than the UI form that happens to submit the data.\n\n**Testing and debugging.** Learn to construct a small reproduction, inspect logs, form a hypothesis, and falsify it. A test that fails for the right reason is often more valuable than a generated suite of tests that merely passes.\n\n**Version control and build systems.** Understand what you are committing, what your build actually executes, and how to reproduce a release. A green checkmark is not an architectural explanation.\n\nThese fundamentals are not a curriculum from a vanished era. They are the vocabulary we need to inspect modern systems honestly.\n\n## Junior Engineers Face a Particular Risk\n\nMany experienced engineers learned through boring work. They traced a stack, fixed an off-by-one error, wrote a bad query, investigated a deadlock, and gradually developed an intuition about where things break.\n\nSome of those tasks can now be delegated instantly.\n\nThat is good for delivery speed. It can be bad for learning if we delegate the experience before we have developed the judgment that experience was supposed to build.\n\nA junior developer does not become more capable simply because the code submitted under their name is more sophisticated. They become more capable by understanding why it works, why it fails, and what alternatives exist.\n\nThe answer is not to ban the tools. It is to change how we use them.\n\nAsk the model to explain a solution, then challenge the explanation. Request two approaches and compare their complexity. Write the test first. Reproduce a bug without asking for the fix. Trace the SQL that the application executes. Predict what happens under an error condition, then run the experiment.\n\nUse AI as a tutor and a sparring partner, not as a replacement for the part of the work that builds competence.\n\n## You Cannot Review What You Do Not Understand\n\nThe phrase *human in the loop* appears frequently in AI discussions. It sounds reassuring until we ask what the human is expected to do.\n\nA review is meaningful only if the reviewer can evaluate the relevant properties of the work. Otherwise, a person is present without exercising judgment.\n\nIn software, that means knowing enough about the language, runtime, architecture, and problem domain to detect the plausible mistake. The most dangerous output is not obviously broken code. It is code that looks exactly like a solution while violating an assumption nobody remembered to test.\n\nWe should become better at review precisely because generation is becoming easier.\n\n## Speed Is Useful Only When Direction Is Sound\n\nThere is a difference between building software quickly and building software well enough that speed continues to matter six months later.\n\nA rushed application can accumulate invisible costs: fragile configuration, missing tests, implicit assumptions, tangled dependencies, and a database schema that resists every new feature.\n\nAI makes it easier to create those costs at a remarkable pace. It also gives us the tools to catch them earlier—if we know what to ask and how to verify the answer.\n\nI want young engineers to use the best tools available. I want them to experiment, build ambitious projects, and move faster than previous generations could.\n\nI also want them to learn the basics so thoroughly that they can recognize when a tool is wrong, when an abstraction leaks, and when the clever solution is not the correct one.\n\nThe purpose of fundamentals is not to slow us down.\n\nIt is to make sure we know where we are going when we accelerate.",
    "coverImageUrl": null,
    "coverImageAlt": null,
    "readingTimeMinutes": 5,
    "status": "published",
    "isFeatured": true,
    "isPinned": false,
    "author": {
      "id": "local-fakeintellect",
      "username": "fakeintellect",
      "displayName": "FakeIntellect",
      "bio": "Long-form essays on technology, philosophy, and the practice of thinking clearly.",
      "avatarUrl": null,
      "twitterHandle": null,
      "githubHandle": null,
      "createdAt": "2026-11-18T00:00:00.000Z"
    },
    "tags": [
      {
        "id": "local-engineering",
        "slug": "engineering",
        "name": "Engineering",
        "color": "#3b82f6",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-technology",
        "slug": "technology",
        "name": "Technology",
        "color": "#06b6d4",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-opinion",
        "slug": "opinion",
        "name": "Opinion",
        "color": "#ef4444",
        "description": null,
        "postCount": 3
      }
    ],
    "viewCount": 0,
    "likeCount": 0,
    "commentCount": 0,
    "publishedAt": "2026-11-16T12:00:00.000Z",
    "createdAt": "2026-11-16T12:00:00.000Z",
    "updatedAt": "2026-11-16T12:00:00.000Z"
  },
  {
    "id": "local-the-most-exciting-thing-about-ai-is-what-we-can-build",
    "slug": "the-most-exciting-thing-about-ai-is-what-we-can-build",
    "title": "The Most Exciting Thing About AI Isn't Artificial Intelligence. It's What We Can Finally Build.",
    "subtitle": "The opportunity is not in generating more code. It is in building better systems.",
    "excerpt": "Shared infrastructure, knowledge retrieval, and carefully scoped automation create leverage that raw code generation cannot.",
    "content": "The most interesting part of the current AI moment is not that a model can generate code.\n\nIt is what happens when code generation becomes one small component of a deliberately designed system.\n\nI have spent enough time around software projects to recognize a recurring pattern. We solve a problem for one application, then encounter the same problem in the next. Authentication. Configuration. Secrets. Deployment. Logging. Database access. Documentation. Reproducible development environments. The details change, but the basic work returns.\n\nHistorically, teams have had to choose between building reusable infrastructure and getting the next feature out the door. Both choices have costs. AI-assisted development changes the economics of that decision, but only when we use it with some discipline.\n\n## The Opportunity Is in the Connections\n\nConsider three ordinary development projects. Each needs credentials, a database, an API, a frontend, and a way to deploy. Each accumulates its own scripts and its own answers to questions that were already answered somewhere else.\n\nNow imagine a small set of shared capabilities: a gateway for common application concerns, a carefully scoped credential service, an environment bootstrap that is reproducible, and a knowledge base that captures architectural decisions and operating procedures.\n\nAn AI assistant can help create and maintain the glue between these systems. It can explain an unfamiliar integration, draft a migration, generate a test, or turn an operational runbook into something easier to execute.\n\nThe value is not the generated file. The value is that the same solved problem no longer has to be rediscovered in five different repositories.\n\nThat is the kind of leverage I find exciting.\n\n## The Personal Knowledge Vault\n\nA particularly useful example is a personal knowledge vault: a place to preserve decisions, commands, architecture notes, project conventions, and verified solutions.\n\nI do not want an assistant to receive thousands of tokens of unrelated context every time I ask how to start a service. I want it to retrieve the relevant configuration, point to the source, and give an answer within a sensible response budget.\n\nThe difference matters.\n\nA model that remembers an approximation of an old decision can sound persuasive while being wrong. A retrieval system that returns the exact decision record, its location, and its revision history gives the human a basis for verification.\n\nThe useful architecture is not simply *LLM plus database*. It is source-aware retrieval, explicit permissions, relevance ranking, measurable token usage, and a workflow for keeping knowledge current.\n\nIf the result saves time but silently introduces stale advice, we have not solved the problem. We have hidden it.\n\n## Automation Needs Boundaries\n\nI have very little interest in automation that works beautifully in a demonstration and unpredictably in production.\n\nA useful automation has a defined trigger, a defined input, an observable result, and a recovery path. It should be possible to answer what changed, why it changed, and whether the change can be reversed.\n\nFor example, an assistant can propose a database migration. The migration still needs to run through version control, review, validation, and a deployment process. An assistant can draft a CI workflow. The workflow still needs least-privilege credentials and tests that fail for meaningful reasons.\n\nThe presence of an AI model should not make a system less understandable.\n\nIn many cases the best design keeps the model out of the critical execution path. Use it to generate or interpret an artifact. Let deterministic code validate, execute, and audit that artifact.\n\nThis is not a retreat from automation. It is how automation becomes trustworthy enough to use every day.\n\n## Small Teams Can Think in Larger Systems\n\nFor years, a single developer with a good idea still faced the same intimidating checklist: build the client, implement the API, establish the database, configure the infrastructure, write the tests, document the operations, and maintain the entire thing.\n\nThose tasks have not disappeared. But the time required to explore an approach, draft a working starting point, and identify gaps can be dramatically lower.\n\nThis can give independent developers and small teams room to attempt projects they once would have dismissed as impractical.\n\nThe danger is assuming that faster initial implementation means proportionally cheaper ownership. It does not. Security, data integrity, upgrades, and support remain real obligations. The new opportunity is to invest more of our scarce attention in design and judgment rather than repetitive assembly.\n\n## Measure the Improvement\n\nI want to know whether an automated workflow reduces setup time. Whether shared infrastructure cuts duplicated work. Whether retrieval reduces input tokens without reducing answer quality. Whether generated tests catch actual regressions. Whether a team can deploy and recover with less confusion.\n\nThese are better questions than how many lines of code a model wrote.\n\nWe should not confuse activity with progress. We should not confuse novelty with value. And we should not confuse an impressive prompt with a sustainable system.\n\nThe future I am interested in is not one in which engineers become unnecessary. It is one in which engineers can spend more time doing the work that actually requires engineering.\n\nThe remarkable thing is not that the machine can help us write software.\n\nIt is that we may finally have the time and tools to build the systems we kept postponing.",
    "coverImageUrl": null,
    "coverImageAlt": null,
    "readingTimeMinutes": 4,
    "status": "published",
    "isFeatured": true,
    "isPinned": false,
    "author": {
      "id": "local-fakeintellect",
      "username": "fakeintellect",
      "displayName": "FakeIntellect",
      "bio": "Long-form essays on technology, philosophy, and the practice of thinking clearly.",
      "avatarUrl": null,
      "twitterHandle": null,
      "githubHandle": null,
      "createdAt": "2026-11-18T00:00:00.000Z"
    },
    "tags": [
      {
        "id": "local-engineering",
        "slug": "engineering",
        "name": "Engineering",
        "color": "#3b82f6",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-technology",
        "slug": "technology",
        "name": "Technology",
        "color": "#06b6d4",
        "description": null,
        "postCount": 3
      }
    ],
    "viewCount": 0,
    "likeCount": 0,
    "commentCount": 0,
    "publishedAt": "2026-11-17T12:00:00.000Z",
    "createdAt": "2026-11-17T12:00:00.000Z",
    "updatedAt": "2026-11-17T12:00:00.000Z"
  },
  {
    "id": "local-we-need-to-have-the-difficult-conversations-about-ai",
    "slug": "we-need-to-have-the-difficult-conversations-about-ai",
    "title": "We Need to Have the Difficult Conversations About AI. Especially the Ones Nobody Wants to Have.",
    "subtitle": "Progress requires harder questions, not louder certainty.",
    "excerpt": "The ethics of AI, accountability, labour, and uncertainty deserve more than a binary argument about innovation.",
    "content": "We have reached a strange point in the history of technology: the tools are improving faster than our willingness to discuss what their improvement means.\n\nEvery week brings another demonstration. A model writes code, generates a video, passes an examination, or produces an answer that would have taken an experienced professional an afternoon to assemble. The immediate reaction tends to split into two predictable camps. One sees the beginning of a better world. The other sees the beginning of the end of the world.\n\nI find both responses inadequate.\n\nNot because there is nothing to celebrate, or nothing to fear. There is an extraordinary amount of both. The problem is that the conversation becomes a referendum on whether you are *for* or *against* artificial intelligence, as if an increasingly powerful category of technology could be reduced to a team sport.\n\nWe need a better conversation. And the difficult parts of that conversation are precisely the parts we keep finding reasons to postpone.\n\n## Capability Is Not the Same as Understanding\n\nA system can produce a convincing answer without having the kind of understanding we normally associate with a person. That is not a criticism of the system. It is a warning about how readily we confuse presentation with reliability.\n\nSoftware engineers know this problem intimately. A successful build is not a correct program. A passing unit test is not proof that a system will behave correctly under every condition. A polished interface does not establish the integrity of the data behind it.\n\nThe same distinction matters with AI. A fluent answer is an output. Whether that output is true, useful, safe, or appropriate is another question entirely.\n\nWe should be able to appreciate what these systems accomplish while remaining precise about what has, and has not, been demonstrated.\n\n## Who Is Responsible When the Machine Is Wrong?\n\nImagine an AI system that helps a developer introduce a security vulnerability. Or an automated workflow that rejects an important application. Or a model that confidently gives incorrect advice in a setting where mistakes have consequences.\n\nIt is tempting to describe the problem as a model failure. That description is incomplete.\n\nSomeone selected the tool. Someone decided where it would be used. Someone established—or neglected to establish—the checks around its output. Someone determined what would happen when the system was uncertain, unavailable, or wrong.\n\nAccountability cannot disappear into a prompt.\n\nThe more capability we delegate, the more carefully we must design the boundaries of that delegation. Human review cannot be ceremonial. Monitoring cannot mean collecting logs nobody reads. A rollback procedure cannot be a paragraph in a document that has never been tested.\n\nWe have spent decades learning these lessons in ordinary software systems. AI does not make them obsolete. It makes them urgent.\n\n## The Labour Question Is Not an Inconvenient Distraction\n\nThe promise of automation is that a person can accomplish more with less repetitive work. I believe that promise is real.\n\nBut efficiency is not distributed automatically. A company may become more productive without its employees becoming more secure. A junior engineer may gain access to tools capable of generating sophisticated code while simultaneously losing the small, repetitive tasks through which earlier generations learned to build judgment.\n\nThese are not arguments for refusing progress. They are arguments for talking about who benefits, who absorbs the risk, and what institutions need to change.\n\nIf we insist that every discussion of displaced work is simply resistance to innovation, we will miss the opportunity to manage the transition intelligently. If we insist that every productive use of AI is morally suspect, we will miss the opportunity to improve work that is tedious, inaccessible, or unnecessarily expensive.\n\nBoth conclusions are lazy. Neither helps the people who must live with the consequences.\n\n## We Are Also Asking Philosophical Questions Whether We Like It or Not\n\nWhat counts as intelligence? What counts as understanding? When we say a system *reasons*, what evidence do we mean? What is the difference between a convincing simulation of judgment and judgment itself?\n\nThere are serious disagreements about these questions. There should be. It would be remarkable if a field that moves this quickly also arrived at a complete philosophical consensus.\n\nWhat bothers me is not uncertainty. It is the performance of certainty: the claim that an unanswered question has been settled because somebody needs a clean slide for a product launch, a funding round, or a social-media argument.\n\nA thoughtful conversation must leave room for ambiguity without treating all assertions as equally credible.\n\n## What Responsible Progress Actually Looks Like\n\nI want better AI tools. I want them integrated into the systems we build. I want developers, researchers, educators, and small teams to have access to capabilities that previously required enormous budgets.\n\nI also want clear provenance, meaningful evaluation, security controls, privacy safeguards, and a straightforward answer to a basic question: *who is accountable for this system's decisions?*\n\nThat is not an anti-technology position. It is how serious engineering works.\n\nWe do not prove our enthusiasm for aviation by dismissing maintenance. We do not prove our commitment to medicine by refusing clinical trials. We should not prove our belief in AI by pretending that ethical scrutiny is an obstacle rather than part of the work.\n\nThe difficult conversations are not going away. We can have them now, while we still have the opportunity to shape the systems and institutions around us, or we can have them later, after someone else has made the decisions.\n\nWe are building the thing. We have some responsibility for what it becomes.",
    "coverImageUrl": null,
    "coverImageAlt": null,
    "readingTimeMinutes": 5,
    "status": "published",
    "isFeatured": true,
    "isPinned": false,
    "author": {
      "id": "local-fakeintellect",
      "username": "fakeintellect",
      "displayName": "FakeIntellect",
      "bio": "Long-form essays on technology, philosophy, and the practice of thinking clearly.",
      "avatarUrl": null,
      "twitterHandle": null,
      "githubHandle": null,
      "createdAt": "2026-11-18T00:00:00.000Z"
    },
    "tags": [
      {
        "id": "local-ai-ethics",
        "slug": "ai-ethics",
        "name": "AI Ethics",
        "color": "#ef4444",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-philosophy",
        "slug": "philosophy",
        "name": "Philosophy",
        "color": "#8b5cf6",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-technology",
        "slug": "technology",
        "name": "Technology",
        "color": "#06b6d4",
        "description": null,
        "postCount": 3
      },
      {
        "id": "local-opinion",
        "slug": "opinion",
        "name": "Opinion",
        "color": "#ef4444",
        "description": null,
        "postCount": 3
      }
    ],
    "viewCount": 0,
    "likeCount": 0,
    "commentCount": 0,
    "publishedAt": "2026-11-18T12:00:00.000Z",
    "createdAt": "2026-11-18T12:00:00.000Z",
    "updatedAt": "2026-11-18T12:00:00.000Z"
  }
] as Post[];

export function localEssayBySlug(slug: string): Post | undefined {
  return LOCAL_ESSAYS.find((post) => post.slug === slug);
}

export function isLocalEssay(slug: string): boolean {
  return LOCAL_ESSAYS.some((post) => post.slug === slug);
}

export function toPostSummary(post: Post): PostSummary {
  const { content, author, tags, ...rest } = post;
  return {
    ...rest,
    author: {
      id: author.id,
      username: author.username,
      displayName: author.displayName,
      avatarUrl: author.avatarUrl,
    },
    tags: tags.map(({ id, slug, name, color }) => ({ id, slug, name, color })),
  };
}
