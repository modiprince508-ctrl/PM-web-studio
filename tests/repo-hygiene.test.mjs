import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('required application entrypoints and routes exist', () => {
  for (const rel of ['package.json', 'index.html', 'src/App.jsx', 'src/lib/supabase.js', 'src/pages/Contact.jsx', 'src/pages/admin/AdminDashboard.jsx']) {
    assert.equal(fs.existsSync(path.join(root, rel)), true, `Missing ${rel}`);
  }
});

test('gitignore excludes local env files and .env.example is present', () => {
  const gi = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  assert.match(gi, /\.env/);
  assert.equal(fs.existsSync(path.join(root, '.env.example')), true);
  assert.equal(fs.existsSync(path.join(root, '.env')), false, '.env must not be committed');
});
