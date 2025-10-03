import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { questions } from '../shared/schema';
import { generateSecurityPlusQuestions } from '../shared/questionGenerator';
import type { SecurityDomain } from '../shared/schema';
import { eq, sql } from 'drizzle-orm';

const dbSql = neon(process.env.DATABASE_URL!);
const db = drizzle(dbSql);

const DOMAINS: SecurityDomain[] = [
  'general-security-concepts',
  'threats-vulnerabilities-mitigations',
  'security-architecture',
  'security-operations',
  'security-program-management'
];

const TARGET_PER_DOMAIN = 300;
const BATCH_SIZE = 40;
const BATCHES_PER_RUN = 5; // Generate 200 questions max per run to avoid timeout

async function continueGeneration() {
  console.log('🚀 Continuing question bank generation...\n');

  // Check current counts
  const counts = await db
    .select({
      domain: questions.domain,
      count: sql<number>`count(*)::int`
    })
    .from(questions)
    .groupBy(questions.domain);

  const countMap = new Map(counts.map(c => [c.domain, c.count]));
  
  console.log('📊 Current question counts:');
  DOMAINS.forEach(domain => {
    const count = countMap.get(domain) || 0;
    console.log(`  ${domain}: ${count}/${TARGET_PER_DOMAIN}`);
  });
  console.log('');

  // Find domain that needs the most questions
  let targetDomain: SecurityDomain | null = null;
  let maxNeeded = 0;

  for (const domain of DOMAINS) {
    const current = countMap.get(domain) || 0;
    const needed = TARGET_PER_DOMAIN - current;
    if (needed > maxNeeded) {
      maxNeeded = needed;
      targetDomain = domain;
    }
  }

  if (!targetDomain || maxNeeded === 0) {
    console.log('✅ All domains have reached the target of 300 questions!');
    return;
  }

  console.log(`🎯 Focusing on: ${targetDomain} (needs ${maxNeeded} more)\n`);

  const batchesToGenerate = Math.min(BATCHES_PER_RUN, Math.ceil(maxNeeded / BATCH_SIZE));
  let totalGenerated = 0;

  for (let batch = 1; batch <= batchesToGenerate; batch++) {
    const questionsToGenerate = Math.min(BATCH_SIZE, maxNeeded - totalGenerated);
    
    console.log(`Batch ${batch}/${batchesToGenerate}: Generating ${questionsToGenerate} questions...`);
    
    try {
      const startTime = Date.now();
      
      const generatedQuestions = await generateSecurityPlusQuestions({
        domain: targetDomain,
        existingQuestionIds: [],
        count: questionsToGenerate
      });

      const duration = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`✅ Generated ${generatedQuestions.length} questions in ${duration}s`);

      const dbQuestions = generatedQuestions.map(q => ({
        id: q.id,
        domain: q.domain,
        subdomain: q.subdomain,
        scenario: q.scenario,
        question: q.question,
        optionA: q.options[0],
        optionB: q.options[1],
        optionC: q.options[2],
        optionD: q.options[3],
        answer: q.answer,
        explanation: q.explanation,
        examObjective: q.examObjective,
        keywords: JSON.stringify(q.keywords),
        studyNote: q.studyNote || null
      }));

      await db.insert(questions).values(dbQuestions);
      console.log(`💾 Saved to database\n`);

      totalGenerated += generatedQuestions.length;

      // Small delay between batches
      if (batch < batchesToGenerate) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

    } catch (error) {
      console.error(`❌ Error in batch ${batch}:`, error);
      break;
    }
  }

  const newCount = (countMap.get(targetDomain) || 0) + totalGenerated;
  console.log(`\n✅ ${targetDomain}: ${newCount}/${TARGET_PER_DOMAIN} (${totalGenerated} added this run)`);
  console.log('\nRun this script again to continue generating more questions.');
}

continueGeneration()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('❌ Error:', error);
    process.exit(1);
  });
