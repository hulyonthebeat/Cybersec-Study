import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { questions } from '../shared/schema';
import { generateSecurityPlusQuestions } from '../shared/questionGenerator';
import type { SecurityDomain } from '../shared/schema';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const DOMAINS: SecurityDomain[] = [
  'general-security-concepts',
  'threats-vulnerabilities-mitigations',
  'security-architecture',
  'security-operations',
  'security-program-management'
];

const QUESTIONS_PER_DOMAIN = 300;
const BATCH_SIZE = 40; // Generate 40 questions at a time

async function generateQuestionBank() {
  console.log('🚀 Starting question bank generation...');
  console.log(`Target: ${QUESTIONS_PER_DOMAIN} questions per domain (${QUESTIONS_PER_DOMAIN * DOMAINS.length} total)\n`);

  for (const domain of DOMAINS) {
    console.log(`\n📚 Generating questions for domain: ${domain}`);
    console.log('─'.repeat(60));

    const batches = Math.ceil(QUESTIONS_PER_DOMAIN / BATCH_SIZE);
    let totalGenerated = 0;

    for (let batch = 1; batch <= batches; batch++) {
      const questionsToGenerate = Math.min(BATCH_SIZE, QUESTIONS_PER_DOMAIN - totalGenerated);
      
      console.log(`\n  Batch ${batch}/${batches}: Generating ${questionsToGenerate} questions...`);
      
      try {
        const startTime = Date.now();
        
        // Generate questions using OpenAI
        const generatedQuestions = await generateSecurityPlusQuestions({
          domain,
          existingQuestionIds: [],
          count: questionsToGenerate
        });

        const duration = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`  ✅ Generated ${generatedQuestions.length} questions in ${duration}s`);

        // Convert to database format and insert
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
        console.log(`  💾 Saved ${dbQuestions.length} questions to database`);

        totalGenerated += generatedQuestions.length;

        // Progress indicator
        const progress = ((totalGenerated / QUESTIONS_PER_DOMAIN) * 100).toFixed(1);
        console.log(`  Progress: ${totalGenerated}/${QUESTIONS_PER_DOMAIN} (${progress}%)`);

        // Small delay between batches to avoid rate limits
        if (batch < batches) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }

      } catch (error) {
        console.error(`  ❌ Error in batch ${batch}:`, error);
        console.log(`  Retrying batch ${batch} in 5 seconds...`);
        await new Promise(resolve => setTimeout(resolve, 5000));
        batch--; // Retry this batch
        continue;
      }
    }

    console.log(`\n✅ Completed ${domain}: ${totalGenerated} questions generated\n`);
  }

  console.log('\n🎉 Question bank generation complete!');
  console.log(`Total questions generated: ${QUESTIONS_PER_DOMAIN * DOMAINS.length}`);
}

// Run the script
generateQuestionBank()
  .then(() => {
    console.log('\n✅ Script completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Script failed:', error);
    process.exit(1);
  });
