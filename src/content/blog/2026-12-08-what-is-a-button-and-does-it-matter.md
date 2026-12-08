# 02 - What is a button - and does it matter?

<!-- summary: Buttons are (probably) out. Taste is here to stay. -->

<!-- subtitle: Why AI-native products should fight every click - and where design goes instead. -->

Remember when I said this would be a low-stress, no-hype blog about product development?

I lied.

**Let's talk about why we should go to war with buttons.**

Here's the take: The frontier changed. Buttons are (probably) out. Taste is here to stay.

> [!NOTE]
> **Quick note on scope**
>
> Before my designer friends start sharpening their knives: I'm not talking about Figma, Spotify (though Spotify could really lose a couple of buttons) or your favorite game. When doing the thing is the point, keep your buttons.
>
> I'm talking about products where users want an outcome and couldn't care less how it gets produced: keeping product data clean, building reports, producing content, shipping feeds. That's a huge chunk of software. And it's exactly where a new kind of product is showing up right now - one you have to think about differently.

## Confessions of a button person

I come from a UI/UX design background. Which means I used to (and still do) spend ungodly amounts of time figuring out where a button should go and how to layer my screens so they feel intuitive. Damn it, I even have a certificate in dashboard design. So you know I went deep down that rabbit hole.

Then I dove head first into AI, MCPs and harnesses, and it taught me one thing I didn't expect: I care a lot less about UI than I'd like to admit - as long as the job gets done. Buttons? Delete them all.

## What buttons were actually for

Here's what finally changed my thinking:

We built beautiful, intuitive UIs because we served people who couldn't help themselves on a non-abstracted level (aka terminal = scary). The software could do the work, but it couldn't decide when to do it. That decision needed the user's domain expertise. So we built buttons. Lots of them. And the user pressed them at the right moment (mostly).

Good product work has always meant: remove, cluster, abstract, until users get where they want to go faster. But there was a limit. Some buttons and workflows just couldn't be removed. (an old classic: "Export to CSV". The most-used feature in half of all B2B software, because the real work happened in Excel on Ron's ThinkPad anyway.)

![Three seller portals each export a CSV to the same workbook on Ron’s ThinkPad, final_v7_ACTUAL.xlsx. A note reads “Where the work happens.”](../images/blog/rons-thinkpad.svg)

## Outcomes beat makeup

The second we hand a task to an AI agent, the button's job disappears. The agent decides when to act. What's left for the interface is letting the user check the outcome with - again - as few buttons as possible.

And that's what people pay for anyway. **People buy outcomes, not UI.** Superior outcomes will beat makeup in the long run.

Take backlane, which we're building at shopvibes. If you're in eCom and sell on multiple marketplaces, your Monday looks like this: log into three seller portals, click through three different ad reports, export three order lists, hunt down rejected product data channel by channel. backlane doesn't add a fourth portal. It barely has a UI of its own. It's an MCP server that hands your marketplace accounts to the AI assistant you already use. That AI-Agent gets a lot more powerful. You ask "which products got rejected where, and why?" and get the answer. Or even better: You tell your AI Agent to keep a look out for anomalies and it will tell you itself. The buttons that are left are the ones that should be: connect your accounts once, decide whether the AI may write at all, and review changes before they go live.

AI experiences are fundamentally about solving the user's task with as little intervention as possible, so that at some point they can run autonomously. I think we need to hit that threshold fast, because meat proxy fatigue is setting in. (Meat proxy: a human who's only there to accept the AI's changes and approve its access requests. Try getting that picture out of your head.)

![Employee of the Month goes to Ron’s computer mouse, pictured in a suit and tie. “1,248 approvals. 0 decisions.” Even the award is stamped APPROVED.](../images/blog/rons-employee-of-the-month.svg)

Remember when watching ChatGPT do its thing was exciting and you were happy to help out? Yeah, those times are over.

Which brings me to the part that's easy to underestimate: if users only check results, the review screen becomes the most important UI you have. Previews, comparisons, undo, and a clear signal of when to trust the machine and when not to. *And every gate you keep has to be a real decision.* A gate that only asks for a nod produces exactly the meat proxies we're trying to get rid of.

## A thought experiment

So here's my thought experiment for you:

**Every time a user has to press a button, your product failed.**

Okay, to be fair: not every button is a failure. Some buttons execute work - generate, export, sync. Others express intent - this variant, this style, no, not like that. The first kind should disappear. The second kind is where your user's own taste lives. Keep it.

*Zero-touch UI should be the new goal for most AI-native products.* How many buttons can you remove? How much of the intelligence can live in LLMs that get proper tools to help themselves?

## This is not the end of design

Let me be clear: All the rules of good UX and UI design are still valid. There's still a lot of UI to be built, and we need great designers more than ever. Plenty of products can only be communicated visually.

What changes is the starting point. As product leaders, we used to break a job into sub-tasks and turn each one into a button, until users could theoretically solve anything in our system. That doesn't cut it anymore. We need to start with the end goal: let an agent solve the whole task first. Then figure out what it can't do yet - where a human genuinely has to step in - and put a gate there. Only there. And with every iteration, every eval run, every model upgrade, try to remove another one.

## Where taste goes next

That's why taste is here to stay - it just moves somewhere else. The material we design with shifts from font, color and spacing to agent personality and tonality:

- How concisely should my product answer the user?
- At which threshold should it stop and ask for help?
- What makes a response valid - and what makes it good?
- Who takes ownership of what in the relationship between software and user?

None of these come with a style guide yet. *They need taste - the same taste we used to spend on button placement.*

It's a tough one to wrap your head around. But it changes a lot.
