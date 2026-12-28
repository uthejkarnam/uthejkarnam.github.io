---
title: AI agents that diagnose and repair a broken deployment
order: 1
kind: MSc thesis, 2026
summary: Two LLM agents work out why a Kubernetes application has failed, then fix it using 12 tools. I tested them against a rule-based system over 1,000 trials each.
points:
  - Recovered all 1,000 injected faults. The rule-based system recovered 992.
  - Named the right cause in 98.1% of those trials, and in 52.8% of unfamiliar real-world failures, where the rules managed 18.3%.
  - Was 5 seconds slower per repair on average, at 44.9 seconds against 40.0.
tech: [Python, Claude on Amazon Bedrock, ChromaDB, LangChain, Flask, Docker, Kubernetes, Chaos Mesh]
code: https://github.com/uthejkarnam/Agentic-AI-for-Autonomous-CI-CD-Pipeline-Management
caseStudy: true
---

## The problem

When software breaks after a release, someone has to read the logs, work out the cause and choose a fix. Scripts can do this for failures you already know about, but they only match the patterns someone wrote down. I wanted to find out whether LLM agents could handle the rest, and to measure it fairly instead of relying on a good demo.

## Decisions that mattered

**A fair opponent.** The rule-based system had the correct scripted fix for each type of fault, and both systems used the same failure detection and the same definition of "recovered". The difference was how each one chose its fix.

**Two agents instead of one.** The Observer only diagnoses. The Reasoner only repairs. Keeping them apart meant I could score the diagnosis separately from the fix.

**Past incidents as evidence.** Before it names a cause, the Observer looks up similar failures in a small library of 21 known fixes stored in ChromaDB.

**Recovery is checked, not claimed.** A trial counted only when every pod was ready and the shop's front page answered with HTTP 200. The agent saying it had fixed something was never enough.

## What didn't work so well

**It is slower.** The agent took 44.9 seconds on average against 40.0 for the rules. For faults you already know, a script is quicker and costs nothing to run.

**It confuses two similar faults.** Of its 19 wrong diagnoses, 16 were memory exhaustion mistaken for CPU exhaustion. It still recovered every one.

**Unfamiliar failures are much harder.** Accuracy fell from 98.1% to 52.8% on real GitHub Actions failures from open-source projects. That is far better than the rules, but nearly half the answers were wrong, so I wouldn't let it act alone on failures like these.

**It had a playbook for known faults.** The Reasoner's instructions suggest which tools suit each of the ten faults. So 100% recovery shows it can diagnose a fault and follow through, not that it can invent a fix for something new.

**Some faults were dropped.** Network, DNS, disk, certificate and clock faults couldn't be injected reliably on my local cluster, so I left them out of the study.
