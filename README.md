# SkillGraph

SkillGraph is a graph-based job recommendation application that helps candidates discover suitable job opportunities based on their existing skills and related skills.

The application uses a graph database to connect candidates, skills, related skills, jobs, and companies. It provides both direct job recommendations and recommendations discovered through related skills.

---

## 1. Problem Statement

Traditional job recommendation systems can mainly compare the skills a candidate already has with the skills required by a job.

SkillGraph goes one step further by using relationships between skills.

For example:

```text
Rahul
  |
  | HAS_SKILL
  v
JavaScript
  |
  | RELATED_TO
  v
TypeScript
  |
  | REQUIRES_SKILL
  v
Angular Developer
  |
  | OFFERED_BY
  v
TechNova
```

In this case, Rahul already knows JavaScript.

Since JavaScript is related to TypeScript and the Angular Developer job requires TypeScript, SkillGraph can identify the Angular Developer opportunity as a related-skill recommendation.

---

## 2. Target User

The primary user of SkillGraph is a candidate or job seeker.

The user selects their name and clicks **Find Jobs**.

The application then shows:

1. Jobs matching the candidate's existing skills.
2. Jobs that can be discovered through related skills.
3. The company offering the related job opportunity.

---

## 3. What the Application Does

The application provides two types of recommendations.

### Direct Job Recommendation

The application finds jobs that require skills the candidate already has.

Example:

```text
Rahul
  |
  | HAS_SKILL
  v
JavaScript
  ^
  |
  | REQUIRES_SKILL
  |
Frontend Developer
```

### Related Skill Recommendation

The application traverses multiple relationships to discover additional opportunities.

Example:

```text
Rahul
  |
  | HAS_SKILL
  v
JavaScript
  |
  | RELATED_TO
  v
TypeScript
  ^
  |
  | REQUIRES_SKILL
  |
Angular Developer
  |
  | OFFERED_BY
  v
TechNova
```

---

## 4. Features

- Candidate selection
- Direct job recommendations
- Related-skill job recommendations
- Company information for recommended jobs
- Graph-based multi-hop recommendation
- Loading state
- Empty state
- Error handling
- Seed script for creating database data
- REST API between Angular and the backend
- Parameterized Cypher queries

---

## 5. Why Use a Graph Database?

A graph database is suitable for this application because the main information is based on relationships.

The application contains relationships such as:

```text
Candidate
    |
    | HAS_SKILL
    v
Skill
    |
    | RELATED_TO
    v
Skill

Job
    |
    | REQUIRES_SKILL
    v
Skill

Job
    |
    | OFFERED_BY
    v
Company
```

The recommendation logic requires traversing these relationships.

For example:

```text
Candidate
    ↓
HAS_SKILL
    ↓
Skill
    ↓
RELATED_TO
    ↓
Related Skill
    ↓
REQUIRES_SKILL
    ↓
Job
    ↓
OFFERED_BY
    ↓
Company
```

This multi-hop relationship traversal is the main reason a graph database is used in SkillGraph.

---

## 6. Technology Stack

### Frontend

- Angular
- TypeScript
- HTML
- CSS

### Backend

- Node.js
- Express.js
- JavaScript

### Database

- CognoDB
- Neo4j JavaScript Driver
- Cypher

### Other Technologies

- REST API
- dotenv
- CORS
- Nodemon

---

## 7. Application Architecture

```text
+----------------------+
|   Angular Frontend   |
|                      |
| Candidate Selection  |
| Job Recommendations  |
+----------+-----------+
           |
           | HTTP
           v
+----------------------+
|   Node.js / Express  |
|                      |
| Recommendation APIs  |
+----------+-----------+
           |
           | Cypher
           v
+----------------------+
|       CognoDB        |
|                      |
| Candidate            |
| Skill                |
| Job                  |
| Company              |
| Relationships        |
+----------------------+
```

---

## 8. Data Model

The main graph entities are:

```text
Candidate
Skill
Job
Company
```

The relationships are:

```text
Candidate -[:HAS_SKILL]-> Skill

Skill -[:RELATED_TO]-> Skill

Job -[:REQUIRES_SKILL]-> Skill

Job -[:OFFERED_BY]-> Company
```

### Graph Model

```text
Candidate
    |
    | HAS_SKILL
    v
  Skill
    |
    | RELATED_TO
    v
  Skill

Job
    |
    | REQUIRES_SKILL
    v
  Skill

Job
    |
    | OFFERED_BY
    v
 Company
```

---

## 9. Seed Data

The project includes a seed script that automatically creates realistic sample data in CognoDB.

The current database contains:

```text
18 nodes
27 relationships
```

The seed data includes:

- Candidates
- Skills
- Jobs
- Companies
- Candidate-to-skill relationships
- Skill-to-skill relationships
- Job-to-skill relationships
- Job-to-company relationships

The seed script can be executed using:

```bash
npm run seed
```

---

## 10. Example Recommendation

For Rahul, the application can find direct recommendations such as:

```text
Rahul
  |
  +-- JavaScript --> Frontend Developer
  |
  +-- JavaScript --> Full Stack Developer
  |
  +-- React -------> Frontend Developer
  |
  +-- React -------> Full Stack Developer
  |
  +-- Node.js -----> Full Stack Developer
  |
  +-- Node.js -----> Backend Developer
```

The application can also discover related-skill opportunities:

```text
Rahul
  |
  +-- JavaScript
  |      |
  |      +-- TypeScript
  |              |
  |              +-- Angular Developer
  |                      |
  |                      +-- TechNova
  |
  +-- React
         |
         +-- Angular
                |
                +-- Angular Developer
                        |
                        +-- TechNova
```

---

## 11. Main Cypher Queries

### Direct Job Recommendation

```cypher
MATCH (candidate:Candidate {name: $candidateName})
      -[:HAS_SKILL]->(skill:Skill)
      <-[:REQUIRES_SKILL]-(job:Job)

RETURN candidate.name AS candidate,
       skill.name AS skill,
       job.title AS job
```

### Related Skill Recommendation

```cypher
MATCH (candidate:Candidate {name: $candidateName})
      -[:HAS_SKILL]->(skill:Skill)
      -[:RELATED_TO]->(relatedSkill:Skill)
      <-[:REQUIRES_SKILL]-(job:Job)

OPTIONAL MATCH (job)-[:OFFERED_BY]->(company:Company)

RETURN candidate.name AS candidate,
       skill.name AS currentSkill,
       relatedSkill.name AS relatedSkill,
       job.title AS job,
       company.name AS company
```

The queries use parameters such as `$candidateName` instead of directly concatenating user input into Cypher queries.

---

## 12. API Endpoints

### Direct Recommendations

```http
GET /api/recommendations/:candidateName
```

Example:

```text
GET /api/recommendations/Rahul
```

### Related-Skill Recommendations

```http
GET /api/recommendations/:candidateName/related
```

Example:

```text
GET /api/recommendations/Rahul/related
```

---

## 13. Example API Response

### Direct Recommendations

```json
[
  {
    "candidate": "Rahul",
    "skill": "JavaScript",
    "job": "Frontend Developer"
  },
  {
    "candidate": "Rahul",
    "skill": "JavaScript",
    "job": "Full Stack Developer"
  },
  {
    "candidate": "Rahul",
    "skill": "React",
    "job": "Frontend Developer"
  },
  {
    "candidate": "Rahul",
    "skill": "React",
    "job": "Full Stack Developer"
  },
  {
    "candidate": "Rahul",
    "skill": "Node.js",
    "job": "Full Stack Developer"
  },
  {
    "candidate": "Rahul",
    "skill": "Node.js",
    "job": "Backend Developer"
  }
]
```

### Related-Skill Recommendations

```json
[
  {
    "candidate": "Rahul",
    "currentSkill": "JavaScript",
    "relatedSkill": "TypeScript",
    "job": "Angular Developer",
    "company": "TechNova"
  },
  {
    "candidate": "Rahul",
    "currentSkill": "React",
    "relatedSkill": "Angular",
    "job": "Angular Developer",
    "company": "TechNova"
  }
]
```

---

## 14. Project Structure

```text
skillgraph/
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── services/
│   │       │   └── recommendation.service.ts
│   │       ├── app.ts
│   │       ├── app.html
│   │       ├── app.css
│   │       ├── app.config.ts
│   │       └── app.routes.ts
│   │
│   ├── package.json
│   └── angular.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── routes/
│   │   │   └── recommendationRoutes.js
│   │   ├── seed/
│   │   │   └── seed.js
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## 15. Prerequisites

Before running the application, install:

- Node.js
- npm
- Angular CLI
- Access to a CognoDB instance

Check Node.js:

```bash
node --version
```

Check npm:

```bash
npm --version
```

Check Angular CLI:

```bash
ng version
```

---

## 16. CognoDB Configuration

Create a `.env` file inside the `backend` folder.

Example:

```env
NEO4J_URI=your_cognodb_uri
NEO4J_USERNAME=your_username
NEO4J_PASSWORD=your_password
PORT=3000
```

Use the actual connection details provided by your CognoDB instance.

### Important

Do not commit the `.env` file to GitHub.

The repository contains `.env.example` as a configuration template.

---

## 17. Backend Installation

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

## 18. Seed the Database

Make sure the CognoDB instance is running and configured correctly.

From the backend directory:

```bash
npm run seed
```

Expected output:

```text
Starting database seed...
Nodes created successfully.
Candidate and skill relationships created.
Job and skill relationships created.
Company relationships created.
Database seed completed successfully.
```

---

## 19. Start the Backend

From the backend directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:3000
```

---

## 20. Frontend Installation

Open another terminal.

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

---

## 21. Start the Frontend

Run:

```bash
ng serve
```

Open the application:

```text
http://localhost:4200
```

---

## 22. How to Use the Application

1. Open the SkillGraph application.
2. Select a candidate.
3. Click **Find Jobs**.
4. View direct job recommendations.
5. View related-skill opportunities.
6. Check the company associated with the related opportunity.

For example:

```text
Candidate: Rahul

Click:
Find Jobs
```

The application displays direct and related recommendations.

---

## 23. UI States

### Initial State

The application asks the user to select a candidate and click **Find Jobs**.

### Loading State

While recommendations are being retrieved:

```text
Finding Jobs...
```

The button is temporarily disabled.

### Results State

The application displays:

- Recommended Jobs
- Matched skills
- Related Skill Opportunities
- Current skill
- Related skill
- Company

### Empty State

If no recommendations are available, the application informs the user instead of displaying an empty screen.

### Error State

If the backend/API cannot be reached, the application displays a user-friendly error message.

---

## 24. Testing

The following functionality has been tested:

| Test | Expected Result |
|---|---|
| Application loads | SkillGraph UI appears |
| Candidate selection | Candidate can be selected |
| Find Jobs | Recommendations appear |
| Direct recommendations | Matching jobs are displayed |
| Related recommendations | Related opportunities are displayed |
| Company information | Company is displayed |
| Single click | Results appear after one click |
| Loading state | Finding Jobs state is displayed |
| Empty state | Appropriate message is displayed |
| Backend unavailable | User-friendly error is displayed |
| Direct API | JSON recommendations are returned |
| Related API | Graph-based recommendations are returned |
| Seed script | Database data is created successfully |

---

## 25. Screenshots

The final submission should include screenshots demonstrating:

### Application Home Screen

_Add screenshot here._

### Direct Job Recommendations

_Add screenshot here._

### Related Skill Recommendations

_Add screenshot here._

### CognoDB Graph

_Add screenshot of the graph showing candidates, skills, jobs and companies here._

---

## 26. Demo

Hosted application:

```text
TODO: Add hosted application URL
```

---

## 27. Repository

GitHub repository:

```text
TODO: Add GitHub repository URL
```

---

## 28. Error and Security Considerations

- Database credentials are stored in environment variables.
- `.env` is excluded from version control.
- `.env.example` is provided as a configuration template.
- Cypher queries use parameters instead of directly concatenating user input.
- API errors are handled by the application.
- The frontend provides a user-friendly error state when recommendations cannot be loaded.

---

## 29. Future Improvements

Possible future improvements include:

- More candidates and job data
- Skill matching scores
- Job filtering
- Job search
- Candidate profile management
- Authentication
- Recommendation ranking
- More advanced graph traversal
- Deployment of the complete application
- Additional graph-based recommendation strategies

---

## 30. Conclusion

SkillGraph demonstrates how a graph database can be used to build a relationship-based recommendation system.

Instead of only checking whether a candidate directly matches a job, the application can traverse related skills to discover additional opportunities.

The core recommendation path is:

```text
Candidate
    ↓
HAS_SKILL
    ↓
Skill
    ↓
RELATED_TO
    ↓
Related Skill
    ↓
REQUIRES_SKILL
    ↓
Job
    ↓
OFFERED_BY
    ↓
Company
```

This demonstrates the value of graph-based data modeling and multi-hop relationship traversal for recommendation use cases.

---

## 31. Author

**Ashiv Prajapati**
