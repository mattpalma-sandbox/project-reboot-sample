import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeRecord} from './revive.mjs';
const pr={number:32,merged_at:'2026-12-17T20:00:00Z',base:{ref:'main'},labels:[{name:'revived'}],user:{login:'demo-dev'},body:'project: the-bug-dungeon\n- [x] GitHub Copilot\n- [ ] Azure\nsummary: Fixed spawn loop.'};
const seeds=[{id:'the-bug-dungeon',name:'The Bug Dungeon'}];
const record=(p)=>makeRecord(p,'sandbox/reboot',seeds);
test('valid merged labeled seed PR becomes a statue',()=>{const r=record(pr);assert.equal(r.projectName,'The Bug Dungeon');assert.equal(r.prUrl,'https://github.com/sandbox/reboot/pull/32');assert.deepEqual(r.toolsUsed,['GitHub Copilot']);});
test('does not promote unmerged, unlabeled, wrong base, or incomplete PRs',()=>{for(const changes of [{merged_at:null},{labels:[]},{base:{ref:'other'}},{body:'project: X\nsummary: '}])assert.equal(record({...pr,...changes}),null);});
test('present arbitrary body text as bounded text with a canonical link',()=>{const r=record({...pr,html_url:'https://example.invalid',body:`project: My Repo\nsummary: ${'<b>Fixed</b>'.repeat(100)}`});assert.equal(r.projectId,'own-repo');assert.equal(r.revivalSummary.length,160);assert.ok(!r.revivalSummary.includes('<'));assert.match(r.prUrl,/^https:\/\/github\.com\//);});
