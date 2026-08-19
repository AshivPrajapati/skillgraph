const express = require('express');
const driver = require('../config/database');

const router = express.Router();

router.get('/:candidateName', async (req, res) => {
  const { candidateName } = req.params;
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (candidate:Candidate {name: $candidateName})
            -[:HAS_SKILL]->(skill:Skill)
            <-[:REQUIRES_SKILL]-(job:Job)
      RETURN candidate.name AS candidate,
             skill.name AS skill,
             job.title AS job
      `,
      { candidateName }
    );

    const recommendations = result.records.map(record => ({
      candidate: record.get('candidate'),
      skill: record.get('skill'),
      job: record.get('job')
    }));

    res.json(recommendations);

  } catch (error) {
    console.error('Recommendation error:', error.message);

    res.status(500).json({
      message: 'Failed to get recommendations'
    });

  } finally {
    await session.close();
  }
});

router.get('/:candidateName/related', async (req, res) => {
  const { candidateName } = req.params;
  const session = driver.session();

  try {
    const result = await session.run(
      `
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
      `,
      { candidateName }
    );

    const recommendations = result.records.map(record => ({
      candidate: record.get('candidate'),
      currentSkill: record.get('currentSkill'),
      relatedSkill: record.get('relatedSkill'),
      job: record.get('job'),
      company: record.get('company')
    }));

    res.json(recommendations);

  } catch (error) {
    console.error('Related recommendation error:', error.message);

    res.status(500).json({
      message: 'Failed to get related recommendations'
    });

  } finally {
    await session.close();
  }
});

module.exports = router;