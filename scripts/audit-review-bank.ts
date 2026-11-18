import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { GRADE_LEARNING_CONTENT } from '../src/content/learningContent';
import { getAllLessons } from '../src/utils/curriculum';
import { auditReviewBanks } from '../src/utils/reviewBankAudit';

const args=process.argv.slice(2);
if(args.length&&!(args.length===2&&args[0]==='--output')) throw new Error('Usage: npm run audit:review -- [--output report.json]');
const root=fileURLToPath(new URL('../',import.meta.url));
const banks=Object.values(GRADE_LEARNING_CONTENT);
const report={...auditReviewBanks(banks,getAllLessons()),sourceSha256:Object.fromEntries(banks.map(b=>[b.grade,createHash('sha256').update(readFileSync(resolve(root,`src/content/grades/grade${b.grade}.json`))).digest('hex')]))};
if(args.length) {
  writeFileSync(resolve(args[1]),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({output:args[1],...report.totals}));
} else console.log(JSON.stringify(report,null,2));
if(report.totals.errors) process.exitCode=1;
