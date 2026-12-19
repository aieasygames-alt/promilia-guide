import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { entities } from '../src/data/entities.ts';
import { englishEntities, englishEntity, entityDetailLocales, isEntityDetailPublishable, isEnglishEntityDetailPublishable, entityImpact } from '../src/lib/entity-publication.mjs';
const sources=JSON.parse(await readFile('src/data/sources.json','utf8'));
test('thirty-four English practical details have distinct sections and current source snapshots',()=>{
  assert.equal(englishEntities.length,34);assert.equal(new Set(englishEntities.map(e=>e.id)).size,34);
  for(const entry of englishEntities){const entity=entities.find(e=>e.id===entry.id);assert.ok(isEntityDetailPublishable(entity,'en',sources),entry.id);assert.deepEqual(entityDetailLocales(entity,sources),['zh-hans','ja','en']);assert.ok(entry.sections.length>=4);assert.equal(new Set(entry.sections.map(s=>s.id)).size,entry.sections.length);}
});
test('English detail withdraws on original revision, original review, translation review or source changes',()=>{
 const entity=entities.find(e=>e.id==='krisha'),entry=englishEntity('krisha');
 for(const patch of [{revision:entity.revision+1},{detailReview:{}},{catalogStatus:'pending'}])assert.equal(isEnglishEntityDetailPublishable({...entity,...patch},entry,sources),false);
 for(const patch of [{status:'draft'},{translatedFromRevision:0},{reviewer:''},{reviewedAt:'2026-02-30'},{sections:[]},{sourceChecks:{}}])assert.equal(isEnglishEntityDetailPublishable(entity,{...entry,...patch},sources),false);
 for(const id of [entity.sourceRefs.ja,...entity.detailSourceRefs]){
  for(const patch of [{status:'unavailable'},{checkedAt:'2026-12-07'},{localized:{}}]){
   const changed=sources.map(s=>s.id===id?{...s,...patch}:s);
   assert.equal(isEntityDetailPublishable(entity,'en',changed),false,id);
   assert.ok(!entityDetailLocales(entity,changed).includes('en'));
  }
 }
 assert.ok(entityImpact(entities,entity.sourceRefs.ja).includes('/en/kibo/krisha/'));
});
test('untranslated ecology entries do not invent English practical pages',()=>{
 const entity=entities.find(e=>e.id==='symphoria');assert.equal(isEntityDetailPublishable(entity,'en',sources),false);assert.ok(!entityDetailLocales(entity,sources).includes('en'));
});
