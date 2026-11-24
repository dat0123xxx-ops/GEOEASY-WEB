from pathlib import Path
import copy, hashlib, json, subprocess

root = Path('/workspace/sites/geoeasy')
baseline = '4e48b79013c5689ecb1ee3261ddda17b24a274b5'
targets = {'geo6-b07', 'geo6-b08', 'geo10-b05'}
changed, unchanged, summaries = [], [], 0
bank_totals = {'lessons': 0, 'mcq': 0, 'caseStudies': 0}
def old_bytes(path):
    return subprocess.check_output(['git', 'show', f'{baseline}:{path}'], cwd=root)
def strip(lesson):
    result = copy.deepcopy(lesson)
    result.pop('takeaways', None)
    result.pop('studyGuide', None)
    for topic in result['topics']:
        topic.pop('summary', None)
        for subtopic in topic.get('subtopics', []):
            subtopic.pop('summary', None)
    return result
for grade in [6, 7, 8, 9, 10, 11, 12]:
    path = f'src/content/grades/grade{grade}.json'
    before, after = json.loads(old_bytes(path)), json.loads((root/path).read_bytes())
    assert len(before['lessons']) == len(after['lessons'])
    for prior, current in zip(before['lessons'], after['lessons']):
        lesson_id = current['lessonId']
        assert lesson_id == prior['lessonId']
        if lesson_id in targets:
            assert strip(prior) == strip(current), lesson_id
            assert current['studyGuide']['updatedAt'] == '2026-11-25'
            assert len(current['studyGuide']['selfChecks']) == 2
            changed.append(lesson_id)
            summaries += len(current['topics']) + sum(len(t.get('subtopics', [])) for t in current['topics'])
        else:
            assert prior == current, lesson_id
            unchanged.append(lesson_id)
    for key in before:
        if key != 'lessons':
            assert before[key] == after[key], (grade, key)
    for key in bank_totals:
        bank_totals[key] += len(after[key])
assert set(changed) == targets and len(unchanged) == 193 and summaries == 15
protected = ['src/content/lessonApprovalBaseline.json', 'src/utils/review.ts',
             'src/utils/learningProgress.ts', 'src/features/earth3d/EarthRuntime.ts',
             'src/styles/theme.css', 'public/assets/geoeasy/earth.glb',
             'package.json', 'pnpm-lock.yaml', '.openai/hosting.json',
             'handoff/QA_CHECKLIST_V1_2026-12-03.csv', 'handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv']
hashes = {}
for path in protected:
    data = (root/path).read_bytes()
    assert data == old_bytes(path), path
    hashes[path] = hashlib.sha256(data).hexdigest()
result = {'baseline': baseline, 'changedLessons': changed, 'unchangedLessons': len(unchanged),
          'allowedChangedFields': ['topic.summary', 'subtopic.summary', 'takeaways', 'studyGuide'],
          'summaryFields': summaries, 'selfChecks': 6, 'bankTotals': bank_totals,
          'otherBankFieldsUnchanged': True, 'protectedFileHashes': hashes,
          'oldGlobeCalibration': 'unverified', 'academicApprovalGranted': False,
          'browserOrDeviceCasesMarkedPassed': False}
Path('/workspace/work/u88-u91-solar-2026-11-25/integrity.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k != 'protectedFileHashes'}, ensure_ascii=False))
