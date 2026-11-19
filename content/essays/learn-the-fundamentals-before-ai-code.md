# Before You Ask AI to Write Another Line of Code, Learn What the Code Actually Does.

We are entering an era in which someone can produce a functioning application without being able to explain much of the application they have produced.

That should make us curious. It should also make us uncomfortable.

I use AI development tools. I see their value. I am not interested in turning a practical engineering discussion into a nostalgic argument about whether typing code by hand is somehow morally superior.

But I do think we are making a serious mistake when we treat the ability to produce software as equivalent to the ability to engineer it.

Those are related skills. They are not the same skill.

## A Generated Solution Is Still Your System

Suppose an assistant produces an API endpoint. The code compiles. A request succeeds. The demonstration looks good.

What happens when the input is malformed? When two requests update the same record? When the database connection disappears halfway through the operation? When authorization is checked in the frontend but not the backend? When a query becomes slow at a million rows instead of a hundred?

The model is not the person who will be paged when a deployment fails. The generated code will not explain its own architectural trade-offs when the next developer inherits it.

We need to know what the code is doing.

Not every instruction at the machine-code level, and not every implementation detail of every dependency. But enough to reason about correctness, failure, performance, security, and maintenance.

Without that foundation, the assistant can make us productive in the narrowest possible sense: we produce more artifacts, faster, while becoming less capable of evaluating them.

## The Basic Skills Are Not Optional

I would start with a deliberately unglamorous list.

**Data structures and algorithms.** Not because every developer spends the day implementing balanced trees, but because complexity and representation determine what software can do efficiently.

**Operating systems and processes.** Know what a process is, how the environment is passed to it, why permissions matter, how files and sockets behave, and what your application actually depends on to start.

**Networking.** Understand the difference between a DNS failure, a TLS failure, an HTTP error, and an application error. Learn what happens between the browser and the server instead of treating the network as an invisible tunnel.

**Databases.** Write SQL. Understand transactions, indexes, constraints, joins, and query plans. Know why data integrity belongs in more than the UI form that happens to submit the data.

**Testing and debugging.** Learn to construct a small reproduction, inspect logs, form a hypothesis, and falsify it. A test that fails for the right reason is often more valuable than a generated suite of tests that merely passes.

**Version control and build systems.** Understand what you are committing, what your build actually executes, and how to reproduce a release. A green checkmark is not an architectural explanation.

These fundamentals are not a curriculum from a vanished era. They are the vocabulary we need to inspect modern systems honestly.

## Junior Engineers Face a Particular Risk

Many experienced engineers learned through boring work. They traced a stack, fixed an off-by-one error, wrote a bad query, investigated a deadlock, and gradually developed an intuition about where things break.

Some of those tasks can now be delegated instantly.

That is good for delivery speed. It can be bad for learning if we delegate the experience before we have developed the judgment that experience was supposed to build.

A junior developer does not become more capable simply because the code submitted under their name is more sophisticated. They become more capable by understanding why it works, why it fails, and what alternatives exist.

The answer is not to ban the tools. It is to change how we use them.

Ask the model to explain a solution, then challenge the explanation. Request two approaches and compare their complexity. Write the test first. Reproduce a bug without asking for the fix. Trace the SQL that the application executes. Predict what happens under an error condition, then run the experiment.

Use AI as a tutor and a sparring partner, not as a replacement for the part of the work that builds competence.

## You Cannot Review What You Do Not Understand

The phrase *human in the loop* appears frequently in AI discussions. It sounds reassuring until we ask what the human is expected to do.

A review is meaningful only if the reviewer can evaluate the relevant properties of the work. Otherwise, a person is present without exercising judgment.

In software, that means knowing enough about the language, runtime, architecture, and problem domain to detect the plausible mistake. The most dangerous output is not obviously broken code. It is code that looks exactly like a solution while violating an assumption nobody remembered to test.

We should become better at review precisely because generation is becoming easier.

## Speed Is Useful Only When Direction Is Sound

There is a difference between building software quickly and building software well enough that speed continues to matter six months later.

A rushed application can accumulate invisible costs: fragile configuration, missing tests, implicit assumptions, tangled dependencies, and a database schema that resists every new feature.

AI makes it easier to create those costs at a remarkable pace. It also gives us the tools to catch them earlier—if we know what to ask and how to verify the answer.

I want young engineers to use the best tools available. I want them to experiment, build ambitious projects, and move faster than previous generations could.

I also want them to learn the basics so thoroughly that they can recognize when a tool is wrong, when an abstraction leaks, and when the clever solution is not the correct one.

The purpose of fundamentals is not to slow us down.

It is to make sure we know where we are going when we accelerate.
