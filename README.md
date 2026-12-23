# nofeardiy

**Should you try that home repair yourself?** nofeardiy is for people who believe they break more than they fix, but want to learn to fix.

**Try it: https://mhoff21740.github.io/nofeardiy-app/**

> **Status: version 1 is live,** with three jobs: cut and fit drywall, patch a small hole, and replace a light switch. It hasn't been tested on real jobs yet.

## The problem

Most tutorials start after you've already decided to do it yourself. For a beginner, the hard part comes earlier:

- What could go wrong?
- What tools and skills does this job assume?
- Can I practice before I change something permanently?
- Is hiring someone actually the smarter call?

## How it works

1. **Pick a small job**, such as cutting and fitting drywall.
2. **Answer a short check-in.** A few quick questions about your situation.
3. **Get a plain-language verdict**, with the reasons for it:

| Verdict | Meaning |
|---|---|
| **Try it** | Low risk, and you can tell whether you did it right |
| **Practice first** | Doable, but rehearse on scrap before the real thing |
| **Call a pro** | The cost of a mistake is higher than the cost of help |
| **Stop** | Something may be dangerous. Find out more before touching it |

For jobs you can try or practice, you'll also see numbered steps with pictures, the tools and rough cost, one practice step, common mistakes, and how to tell whether the result is good enough.

**Example (drywall):** you have the tools but haven't made this cut before, so the verdict is *Practice first*. Make a cardboard template, test the fit, then try the cut on a scrap piece.

## Safety first

**Stopping is a good outcome.** If a job may involve live or unknown wiring, gas, plumbing, structural changes, mold, or hazardous materials such as asbestos or lead paint, nofeardiy will tell you to stop and explain what to find out first. Answering "not sure" to a safety question counts the same as "yes", and nothing overrides it.

## Roadmap

- [x] Shape the idea and draft the design
- [x] Approve the design and plan the build
- [x] Version 1: a phone-friendly web app with three hand-written jobs (cut and fit drywall, patch a small hole, replace a light switch)
- [ ] Test it on real jobs
- [ ] Later: AI help for jobs that haven't been written yet

Full details: [v1 design document](docs/superpowers/specs/2026-12-14-nofeardiy-v1-design.md)

## Run it on your own computer

You need [Node.js](https://nodejs.org/).

```
npm install     # once
npm run dev     # preview in a browser
npm test        # check the code and the job files
```

To change a job or add one, see [Adding or editing a job](docs/adding-a-job.md).

## Built while learning

The author isn't a developer. This project is also how they're learning to build software, and there is a plain-English [learning log](docs/learning-log.md).

## Disclaimer

nofeardiy offers general guidance, not professional advice. Rules vary by location, so follow your local codes and manufacturer instructions, and when in doubt, ask a qualified professional. Guidance is written with the United States in mind.
