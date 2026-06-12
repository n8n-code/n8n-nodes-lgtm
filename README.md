# @n8n-dev/n8n-nodes-lgtm

![lgtm Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-lgtm.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-lgtm)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing lgtm API integrations by hand.**

Every time you connect n8n to lgtm, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to lgtm took 5 minutes, not half a day?**

This node gives you **9+ resources** out of the box: **API Root**, **Projects**, **Analyses**, **Code Reviews**, **Issues**, and 4 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-lgtm
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-lgtm`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **lgtm API** → paste your API key
3. Drag the **lgtm** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>API Root</b> (2 operations)</summary>

- Get Version information
- Get API specification

</details>

<details>
<summary><b>Projects</b> (7 operations)</summary>

- Get List projects
- Post Add a project to LGTM
- Delete project by numeric identifier
- Get project by numeric identifier
- Get configuration for a project identified by numeric identifier
- Put Set the administrator configuration for a project identified by numeric identifier
- Get project by URL identifier

</details>

<details>
<summary><b>Analyses</b> (4 operations)</summary>

- Get analysis summary
- Get detailed alert information
- Post Run analysis of a specific commit
- Get analysis summary for a specific commit

</details>

<details>
<summary><b>Code Reviews</b> (2 operations)</summary>

- Post Run code review for a patch
- Get results of code review

</details>

<details>
<summary><b>Issues</b> (1 operations)</summary>

- Get detailed alert information for an issue

</details>

<details>
<summary><b>Operations</b> (1 operations)</summary>

- Get operation status

</details>

<details>
<summary><b>Snapshots</b> (5 operations)</summary>

- Delete Abort database upload process
- Post Complete snapshot upload session
- Put Upload snapshot
- Get Download a snapshot
- Post Start snapshot upload session

</details>

<details>
<summary><b>System</b> (3 operations)</summary>

- Get a summary of the application s health
- Get the identifiers and descriptions of the usage metrics
- Get the computed values of the specified metric

</details>

<details>
<summary><b>Query Jobs</b> (4 operations)</summary>

- Post Run a CodeQL query on one or more projects
- Get the status of a query job
- Get Provide a summary of results for the projects in the query job
- Get Fetch the results of a query job for a specific project

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from lgtm docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official lgtm OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **lgtm** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the lgtm API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
