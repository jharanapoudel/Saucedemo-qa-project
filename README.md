# SauceDemo – QA Testing Project

## Project Overview

This repository contains my QA Final Project based on the **SauceDemo E-commerce Application**.

The project covers different software testing activities, including test planning, manual testing, API testing, performance testing, and test automation.

**Application Under Test:** [SauceDemo](https://www.saucedemo.com/)  
**API Under Test:** [ReqRes](https://reqres.in/)  
**Prepared By:** Jharana Poudel

## Table of Contents

1. [Project Objectives](#project-objectives)
2. [Testing Activities](#testing-activities)
3. [Repository Structure](#repository-structure)
4. [Tools and Technologies](#tools-and-technologies)
5. [Automation Setup and Execution](#automation-setup-and-execution)
6. [Author](#author)

## Project Objectives

- Apply the Software Testing Life Cycle (STLC).
- Prepare test plans, scenarios, test cases, and RTM.
- Perform manual testing and report defects.
- Validate APIs using Postman.
- Analyze performance using JMeter.
- Automate UI and API tests using Playwright and TypeScript.
- Maintain test reports and execution evidence.

## Testing Activities

| Testing Area | Activities / Deliverables |
|---|---|
| Test Planning | Test Plan, Test Scenarios, Test Cases, RTM |
| Manual Testing | Test Execution, Bug Reports, Screenshots and Evidence |
| API Testing | Postman Collection, API Test Scenarios and Reports |
| Performance Testing | JMeter Test Plan, Execution Results and Report |
| Automation Testing | Playwright UI and API Automation, HTML Reports |

**Note:** UI automation is performed on SauceDemo, while API testing and API automation use ReqRes.

## Repository Structure

```text
Saucedemo-qa-project/
│
├── Documentation/
│   ├── Test_Planning/
│   │   ├── Test Plan.docx
│   │   ├── Test Scenario.docx
│   │   └── Test case document.docx
│   │
│   ├── Manual_Testing/
│   │   ├── Bug_Reporting/
│   │   └── Evidences/
│   │       └── Bug Evidence/
│   │
│   └── Playwright_Report/
│
├── Final QA Internship/
├── Jmeter_Documentation/
├── Postman_Documentation/
├── automation/
├── evidence/
├── jmeter/
├── postman/
├── scripts/
│
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── README.md
└── RUN_GUIDE.md
```

## Tools and Technologies

| Tool | Purpose |
|---|---|
| Manual Testing | Functional and UI Testing |
| Postman | API Testing |
| Apache JMeter | Performance Testing |
| Playwright | UI and API Automation |
| TypeScript | Automation Programming |
| Visual Studio Code | Code Editor |
| Git & GitHub | Version Control |

## Automation Setup and Execution

**Prerequisites:** Node.js, npm, and Git.

Clone the repository:

```bash
git clone https://github.com/jharanapoudel/Saucedemo-qa-project.git
```

Navigate to the project:

```bash
cd Saucedemo-qa-project
```

Install dependencies and browsers:

```bash
npm install
npx playwright install
```

**Run automation tests:**

| Command | Description |
|---|---|
| `npm test` | Run all configured tests |
| `npm run test:ui` | Run UI automation tests |
| `npm run test:api` | Run API automation tests |
| `npm run report` | Open Playwright HTML report |
| `npm run summary` | Generate execution summary |

For additional instructions, refer to [RUN_GUIDE.md](RUN_GUIDE.md).

## Author

**Jharana Poudel**

QA Testing | Manual Testing | API Testing | Performance Testing | Automation Testing

**GitHub Repository:** [SauceDemo QA Testing Project](https://github.com/jharanapoudel/Saucedemo-qa-project)

---

*This project demonstrates my practical learning and hands-on experience in Software Quality Assurance.*