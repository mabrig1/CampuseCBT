const { createClient } = require('@supabase/supabase-js');
const ALL_QUESTIONS = require('./data.js'); 

const supabaseUrl = 'https://grxmmonuhgwrinaqagja.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyeG1tb251aGd3cmluYXFhZ2phIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MzY2ODIxOSwiZXhwIjoyMDg5MjQ0MjE5fQ.vWt1C_MDTYgNCnvrLkGOSAP8Fkfh1LV5E9Th7zzz6i0';

const supabase = createClient(supabaseUrl, supabaseKey);

async function runMigration() {
  console.log(`Found ${ALL_QUESTIONS.length} questions. Starting migration to Supabase...`);

  const formattedData = ALL_QUESTIONS.map(q => ({
    course_code: q.course,
    topic: q.topic,
    difficulty: q.difficulty,
    question_text: q.question,
    options: q.options,
    correct_index: q.answer,
    explanation: q.explanation,
    exam_year: q.year || null,
    is_premium: true 
  }));

  const BATCH_SIZE = 50;
  for (let i = 0; i < formattedData.length; i += BATCH_SIZE) {
    const batch = formattedData.slice(i, i + BATCH_SIZE);
    console.log(`Pushing batch ${Math.floor(i / BATCH_SIZE) + 1}...`);
    const { error } = await supabase.from('practice_questions').insert(batch);
    if (error) {
      console.error('❌ Error inserting batch:', error.message);
      return; 
    }
  }
  console.log('✅ Migration Complete! Your question bank is now securely stored in Supabase.');
}

runMigration();