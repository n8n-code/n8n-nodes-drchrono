# @n8n-dev/n8n-nodes-drchrono

![drchrono Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-drchrono.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-drchrono)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing drchrono API integrations by hand.**

Every time you connect n8n to drchrono, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to drchrono took 5 minutes, not half a day?**

This node gives you **4+ resources** out of the box: **Administrative**, **Clinical**, **Billing**, **Practice Management**: with full CRUD operations, typed parameters, and zero manual configuration.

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
npm install @n8n-dev/n8n-nodes-drchrono
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-drchrono`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **drchrono API** → paste your API key
3. Drag the **drchrono** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Administrative</b> (6 operations)</summary>

- Get Doctors List
- Get Doctors Read
- Get User Groups List
- Get User Groups Read
- Get Users List
- Get Users Read

</details>

<details>
<summary><b>Clinical</b> (190 operations)</summary>

- Get Allergies List
- Post Allergies Create
- Get Allergies Read
- Patch Allergies Partial Update
- Put Allergies Update
- Get Amendments List
- Post Amendments Create
- Delete Amendments Delete
- Get Amendments Read
- Patch Amendments Partial Update
- Put Amendments Update
- Get Appointment Profiles List
- Post Appointment Profiles Create
- Delete Appointment Profiles Delete
- Get Appointment Profiles Read
- Patch Appointment Profiles Partial Update
- Put Appointment Profiles Update
- Get Appointment Templates List
- Post Appointment Templates Create
- Delete Appointment Templates Delete
- Get Appointment Templates Read
- Patch Appointment Templates Partial Update
- Put Appointment Templates Update
- Get Appointments List
- Post Appointments Create
- Delete Appointments Delete
- Get Appointments Read
- Patch Appointments Partial Update
- Put Appointments Update
- Get Care Plans List
- Get Care Plans Read
- Get Care Team Members List
- Get Care Team Members Read
- Get Claim Billing Notes List
- Post Claim Billing Notes Create
- Get Claim Billing Notes Read
- Get Clinical Note Field Types List
- Get Clinical Note Field Types Read
- Get Clinical Note Field Values List
- Post Clinical Note Field Values Create
- Get Clinical Note Field Values Read
- Patch Clinical Note Field Values Partial Update
- Put Clinical Note Field Values Update
- Get Clinical Note Templates List
- Get Clinical Note Templates Read
- Get Clinical Notes List
- Get Clinical Notes Read
- Get Consent Forms List
- Post Consent Forms Create
- Get Consent Forms Read
- Patch Consent Forms Partial Update
- Put Consent Forms Update
- Post Consent Forms Apply To Appointment
- Post Consent Forms Unapply From Appointment
- Get Custom Appointment Fields List
- Post Custom Appointment Fields Create
- Get Custom Appointment Fields Read
- Patch Custom Appointment Fields Partial Update
- Put Custom Appointment Fields Update
- Get Custom Demographics List
- Post Custom Demographics Create
- Get Custom Demographics Read
- Patch Custom Demographics Partial Update
- Put Custom Demographics Update
- Get Custom Vitals List
- Get Custom Vitals Read
- Get Documents List
- Post Documents Create
- Delete Documents Delete
- Get Documents Read
- Patch Documents Partial Update
- Put Documents Update
- Get Eobs List
- Post Eobs Create
- Get Eobs Read
- Get Fee Schedules List
- Get Fee Schedules Read
- Get Implantable Devices List
- Get Implantable Devices Read
- Get Insurances List
- Get Insurances Read
- Get Lab Documents List
- Post Lab Documents Create
- Delete Lab Documents Delete
- Get Lab Documents Read
- Patch Lab Documents Partial Update
- Put Lab Documents Update
- Get Lab Orders List
- Post Lab Orders Create
- Delete Lab Orders Delete
- Get Lab Orders Read
- Patch Lab Orders Partial Update
- Put Lab Orders Update
- Get Lab Orders Summary List
- Get Lab Orders Summary Read
- Get Lab Results List
- Post Lab Results Create
- Delete Lab Results Delete
- Get Lab Results Read
- Patch Lab Results Partial Update
- Put Lab Results Update
- Get Lab Tests List
- Post Lab Tests Create
- Delete Lab Tests Delete
- Get Lab Tests Read
- Patch Lab Tests Partial Update
- Put Lab Tests Update
- Get Medications List
- Post Medications Create
- Get Medications Read
- Patch Medications Partial Update
- Put Medications Update
- Patch Medications Append To Pharmacy Note
- Get Patient Communications List
- Post Patient Communications Create
- Get Patient Communications Read
- Patch Patient Communications Partial Update
- Put Patient Communications Update
- Get Patient Flag Types List
- Post Patient Flag Types Create
- Get Patient Flag Types Read
- Patch Patient Flag Types Partial Update
- Put Patient Flag Types Update
- Get Patient Interventions List
- Post Patient Interventions Create
- Get Patient Interventions Read
- Patch Patient Interventions Partial Update
- Put Patient Interventions Update
- Get Patient Lab Results List
- Post Patient Lab Results Create
- Delete Patient Lab Results Delete
- Get Patient Lab Results Read
- Patch Patient Lab Results Partial Update
- Put Patient Lab Results Update
- Get Patient Messages List
- Post Patient Messages Create
- Get Patient Messages Read
- Patch Patient Messages Partial Update
- Put Patient Messages Update
- Get Patient Physical Exams List
- Post Patient Physical Exams Create
- Get Patient Physical Exams Read
- Patch Patient Physical Exams Partial Update
- Put Patient Physical Exams Update
- Get Patient Risk Assessments List
- Post Patient Risk Assessments Create
- Get Patient Risk Assessments Read
- Patch Patient Risk Assessments Partial Update
- Put Patient Risk Assessments Update
- Get Patient Vaccine Records List
- Post Patient Vaccine Records Create
- Get Patient Vaccine Records Read
- Patch Patient Vaccine Records Partial Update
- Put Patient Vaccine Records Update
- Get Patients List
- Post Patients Create
- Delete Patients Delete
- Get Patients Read
- Patch Patients Partial Update
- Put Patients Update
- Get Patients Ccda
- Delete Patients Onpatient Access Delete
- Get Patients Onpatient Access Read
- Post Patients Onpatient Access Create
- Get Patients Qrda 1
- Get Patients Summary List
- Post Patients Summary Create
- Delete Patients Summary Delete
- Get Patients Summary Read
- Patch Patients Summary Partial Update
- Put Patients Summary Update
- Get Prescription Messages List
- Get Prescription Messages Read
- Get Problems List
- Post Problems Create
- Get Problems Read
- Patch Problems Partial Update
- Put Problems Update
- Get Reminder Profiles List
- Post Reminder Profiles Create
- Delete Reminder Profiles Delete
- Get Reminder Profiles Read
- Patch Reminder Profiles Partial Update
- Put Reminder Profiles Update
- Get Sublabs List
- Post Sublabs Create
- Delete Sublabs Delete
- Get Sublabs Read
- Patch Sublabs Partial Update
- Put Sublabs Update

</details>

<details>
<summary><b>Billing</b> (26 operations)</summary>

- Get Billing Profiles List
- Get Billing Profiles Read
- Get Comm Logs List
- Post Comm Logs Create
- Get Comm Logs Read
- Patch Comm Logs Partial Update
- Put Comm Logs Update
- Get Custom Insurance Plan Names List
- Get Custom Insurance Plan Names Read
- Get Eligibility Checks List
- Get Eligibility Checks Read
- Get Line Items List
- Post Line Items Create
- Delete Line Items Delete
- Get Line Items Read
- Patch Line Items Partial Update
- Put Line Items Update
- Get Patient Payment Log List
- Get Patient Payment Log Read
- Get Patient Payments List
- Post Patient Payments Create
- Get Patient Payments Read
- Get Procedures List
- Get Procedures Read
- Get Transactions List
- Get Transactions Read

</details>

<details>
<summary><b>Practice Management</b> (41 operations)</summary>

- Get Inventory Categories List
- Get Inventory Categories Read
- Get Inventory Vaccines List
- Post Inventory Vaccines Create
- Get Inventory Vaccines Read
- Get Messages List
- Post Messages Create
- Delete Messages Delete
- Get Messages Read
- Patch Messages Partial Update
- Put Messages Update
- Get Offices List
- Get Offices Read
- Patch Offices Partial Update
- Put Offices Update
- Post Offices Add Exam Room
- Get Task Categories List
- Post Task Categories Create
- Get Task Categories Read
- Patch Task Categories Partial Update
- Put Task Categories Update
- Get Task Notes List
- Post Task Notes Create
- Get Task Notes Read
- Patch Task Notes Partial Update
- Put Task Notes Update
- Get Task Statuses List
- Post Task Statuses Create
- Get Task Statuses Read
- Patch Task Statuses Partial Update
- Put Task Statuses Update
- Get Task Templates List
- Post Task Templates Create
- Get Task Templates Read
- Patch Task Templates Partial Update
- Put Task Templates Update
- Get Tasks List
- Post Tasks Create
- Get Tasks Read
- Patch Tasks Partial Update
- Put Tasks Update

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from drchrono docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official drchrono OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **drchrono** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the drchrono API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
