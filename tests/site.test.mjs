import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync,readFileSync } from 'node:fs';
import { pages } from '../src/components.mjs';
import '../src/build.mjs';

function load(path) {return readFileSync('dist'+(path==='/'?'/index':path)+'.html','utf8');}
const matches = (html,regex)=>[...html.matchAll(regex)].map(m=>m[1]);

for(const path of Object.keys(pages))test(path+' has real destinations, one active page and descriptive content',()=>{
  const html=load(path);
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,2);
  assert.doesNotMatch(html,/donat(e|ion)|<progress|goal:|amount raised/i);
  for(const href of matches(html,/<a [^>]*?href="([^"]*)"/g)){
    assert.ok(href && !href.includes('#'));
    if(href.startsWith('/')){
      const dest=href.split('?')[0];
      assert.notEqual(dest,path);
      assert.ok(pages[dest],href);
    }
  }
  const imgs = matches(html,/<img [^>]*?src="([^"]*)"/g);
  assert.ok(imgs.length>=3);
  for(const file of imgs)assert.ok(existsSync('dist'+file),file);
  assert.doesNotMatch(html,/<img(?![^>]*alt="[^"]+")[^>]*>/);
  const ids = matches(html,/\bid="([^"]+)"/g);
  assert.equal(new Set(ids).size,ids.length);
  for(const id of matches(html,/aria-controls="([^"]+)"/g))assert.ok(ids.includes(id));
  const actions = matches(html,/<a [^>]*href="([^"]+)" [^>]*class="(?:button|text-link)[^"]*"/g);
  assert.equal(new Set(actions).size,actions.length);
  const buttons = matches(html,/<button [^>]*>(.*?)<\/button>/gs).map(x=>x.replace(/<[^>]+>/g,'').trim()).filter(Boolean);
  assert.equal(new Set(buttons).size,buttons.length);
  assert.ok(html.includes('info@ekzariyafoundation.com') && html.includes('587-999-9187'));
});
test('support area routing',()=>{
  const html=load('/how-we-help');
  assert.equal(matches(html,/class="text-link (disclosure)"/g).length,5);
  assert.match(html,/<a class="text-link" href="\/patients-in-need">/);
});
test('six patient stories across two groups, with three static teasers',()=>{
  assert.equal(matches(load('/patients-in-need'),/<dialog id="([^"]+)"/g).length,6);
  assert.equal(matches(load('/'),/<article class="(patient-card)/g).length,3);
  assert.match(load('/patients-in-need'),/id="more-patients" hidden/);
});
test('contact validation has no submission endpoint',()=>{
  const html=load('/contact-us');
  assert.doesNotMatch(html,/<form[^>]+action=|<(input|textarea|select)[^>]*\bname=/);
  for(const id of ['full-name','email','phone','subject','message'])assert.ok(html.includes('id="'+id+'"'));
  const script=readFileSync('dist/site.js','utf8');
  assert.doesNotMatch(script,/fetch\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/);
});
