---
title: Project title
description: One factual sentence about the implemented project.
status: completed
lang: en
category: Backend
technologies: []
repository: https://github.com/OWNER/REPOSITORY
demo: https://example.org
functionalRequirements: []
nonFunctionalRequirements: []
architecture: Describe the implemented design; keep detailed diagrams in the body.
databaseDesign: Describe tables, relationships, and decisions actually implemented.
apiDesign: Describe routes/contracts actually implemented.
mermaid: []
decisions: []
alternatives: []
security: []
testing: []
performance: []
deployment: Describe the actual deployment.
screenshots: []
limitations: []
lessons: []
futureWork: []
aiDisclosure: State whether AI tools materially contributed and what you reviewed.
---

## Overview

What was built and who it is for.

## Business problem

Describe the problem without exposing confidential client information.

## Requirements

Separate functional and non-functional requirements in frontmatter. State which are implemented.

## Architecture

Document implemented components and data flow. Example Mermaid source:

```mermaid
flowchart LR
  Client --> API
  API --> Database
```

## Key decisions and trade-offs

Compare real alternatives and explain the selected approach.

## Database and API design

Describe schema, transactions, endpoint contracts, validation, and failure behavior as implemented.

## Security and tests

List actual controls and tests. Do not use checklist language to imply unimplemented controls exist.

## Performance

Only include benchmarks you measured, with environment, sample size, and method.

## Deployment and screenshots

Link the real deployed demo and actual screenshots.

## Limitations, lessons, and future improvements

Keep known limitations distinct from planned work.

## AI assistance disclosure

Describe tools/tasks that materially shaped this project and how the output was reviewed and tested.
