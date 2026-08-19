require('dotenv').config();

const driver = require('../config/database');

async function seedDatabase() {
  const session = driver.session();

  try {
    console.log('Starting database seed...');

    await session.run(`
      MERGE (c1:Candidate {name: 'Rahul'})
      MERGE (c2:Candidate {name: 'Priya'})
      MERGE (c3:Candidate {name: 'Amit'})

      MERGE (s1:Skill {name: 'JavaScript'})
      MERGE (s2:Skill {name: 'React'})
      MERGE (s3:Skill {name: 'Node.js'})
      MERGE (s4:Skill {name: 'TypeScript'})
      MERGE (s5:Skill {name: 'Angular'})
      MERGE (s6:Skill {name: 'Python'})
      MERGE (s7:Skill {name: 'SQL'})

      MERGE (co1:Company {name: 'TechNova'})
      MERGE (co2:Company {name: 'CloudWorks'})
      MERGE (co3:Company {name: 'DataSphere'})

      MERGE (j1:Job {title: 'Frontend Developer'})
      MERGE (j2:Job {title: 'Full Stack Developer'})
      MERGE (j3:Job {title: 'Angular Developer'})
      MERGE (j4:Job {title: 'Backend Developer'})
      MERGE (j5:Job {title: 'Data Analyst'})
    `);

    console.log('Nodes created successfully.');

    await session.run(`
      MATCH (rahul:Candidate {name: 'Rahul'})
      MATCH (priya:Candidate {name: 'Priya'})
      MATCH (amit:Candidate {name: 'Amit'})

      MATCH (javascript:Skill {name: 'JavaScript'})
      MATCH (react:Skill {name: 'React'})
      MATCH (node:Skill {name: 'Node.js'})
      MATCH (typescript:Skill {name: 'TypeScript'})
      MATCH (angular:Skill {name: 'Angular'})
      MATCH (python:Skill {name: 'Python'})
      MATCH (sql:Skill {name: 'SQL'})

      MERGE (rahul)-[:HAS_SKILL]->(javascript)
      MERGE (rahul)-[:HAS_SKILL]->(react)
      MERGE (rahul)-[:HAS_SKILL]->(node)

      MERGE (priya)-[:HAS_SKILL]->(javascript)
      MERGE (priya)-[:HAS_SKILL]->(typescript)
      MERGE (priya)-[:HAS_SKILL]->(angular)

      MERGE (amit)-[:HAS_SKILL]->(python)
      MERGE (amit)-[:HAS_SKILL]->(sql)

      MERGE (javascript)-[:RELATED_TO]->(typescript)
      MERGE (react)-[:RELATED_TO]->(angular)
      MERGE (python)-[:RELATED_TO]->(sql)
    `);

    console.log('Candidate and skill relationships created.');

    await session.run(`
      MATCH (frontend:Job {title: 'Frontend Developer'})
      MATCH (fullstack:Job {title: 'Full Stack Developer'})
      MATCH (angularJob:Job {title: 'Angular Developer'})
      MATCH (backend:Job {title: 'Backend Developer'})
      MATCH (analyst:Job {title: 'Data Analyst'})

      MATCH (javascript:Skill {name: 'JavaScript'})
      MATCH (react:Skill {name: 'React'})
      MATCH (node:Skill {name: 'Node.js'})
      MATCH (typescript:Skill {name: 'TypeScript'})
      MATCH (angular:Skill {name: 'Angular'})
      MATCH (python:Skill {name: 'Python'})
      MATCH (sql:Skill {name: 'SQL'})

      MERGE (frontend)-[:REQUIRES_SKILL]->(javascript)
      MERGE (frontend)-[:REQUIRES_SKILL]->(react)

      MERGE (fullstack)-[:REQUIRES_SKILL]->(react)
      MERGE (fullstack)-[:REQUIRES_SKILL]->(node)
      MERGE (fullstack)-[:REQUIRES_SKILL]->(javascript)

      MERGE (angularJob)-[:REQUIRES_SKILL]->(angular)
      MERGE (angularJob)-[:REQUIRES_SKILL]->(typescript)

      MERGE (backend)-[:REQUIRES_SKILL]->(node)
      MERGE (backend)-[:REQUIRES_SKILL]->(sql)

      MERGE (analyst)-[:REQUIRES_SKILL]->(python)
      MERGE (analyst)-[:REQUIRES_SKILL]->(sql)
    `);

    console.log('Job and skill relationships created.');

    await session.run(`
      MATCH (frontend:Job {title: 'Frontend Developer'})
      MATCH (fullstack:Job {title: 'Full Stack Developer'})
      MATCH (angularJob:Job {title: 'Angular Developer'})
      MATCH (backend:Job {title: 'Backend Developer'})
      MATCH (analyst:Job {title: 'Data Analyst'})

      MATCH (technova:Company {name: 'TechNova'})
      MATCH (cloudworks:Company {name: 'CloudWorks'})
      MATCH (datasphere:Company {name: 'DataSphere'})

      MERGE (frontend)-[:OFFERED_BY]->(technova)
      MERGE (fullstack)-[:OFFERED_BY]->(cloudworks)
      MERGE (angularJob)-[:OFFERED_BY]->(technova)
      MERGE (backend)-[:OFFERED_BY]->(cloudworks)
      MERGE (analyst)-[:OFFERED_BY]->(datasphere)
    `);

    console.log('Company relationships created.');
    console.log('Database seed completed successfully.');
  } catch (error) {
    console.error('Seed failed:', error);
  } finally {
    await session.close();
    await driver.close();
  }
}

seedDatabase();