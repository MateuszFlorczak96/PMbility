import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseMath} from '../lib/math-expression.ts';
function rhs(value){return parseMath(value).children.at(-1);}
function evaluate(node,variables={}){
 if(node.type==='text')return node.value in variables?variables[node.value]:Number(node.value);
 if(node.type==='group')return evaluate(node.child,variables);
 if(node.type==='fraction')return evaluate(node.numerator,variables)/evaluate(node.denominator,variables);
 if(node.type==='power')return evaluate(node.base,variables)**evaluate(node.exponent,variables);
 if(node.type==='sqrt')return Math.sqrt(evaluate(node.child,variables));
 if(node.type==='row'){const [a,op,b]=node.children;const x=evaluate(a,variables),y=evaluate(b,variables);return op.value==='×'?x*y:op.value==='+'?x+y:x-y;}
 throw Error('Unsupported expression in arithmetic test');
}
test('communication channel numerator stays together above denominator',()=>{
 const expression=rhs('L = n × (n - 1) / 2');assert.equal(expression.type,'fraction');assert.equal(expression.numerator.type,'row');assert.equal(expression.denominator.value,'2');
 for(const n of [2,6,8,10])assert.equal(evaluate(expression,{n}),n*(n-1)/2);
});
test('fraction precedence preserves EVM ratios and financial percentages',()=>{
 assert.equal(evaluate(rhs('TCPI = (BAC - EV) / (BAC - AC)'),{BAC:100,EV:40,AC:60}),1.5);
 const percentage=rhs('ROA = Profit / Assets x 100');assert.equal(percentage.type,'row');assert.equal(percentage.children[0].type,'fraction');assert.equal(evaluate(percentage,{Profit:25,Assets:100}),25);
 assert.equal(evaluate(rhs('BCR = 200000 / 100000')),2);
});
test('PERT preserves powers, grouped fractions and square roots',()=>{
 assert.equal(evaluate(rhs('V = ((P - O) / 6)^2'),{P:14,O:2}),4);
 assert.equal(evaluate(rhs('SD = sqrt((P - O)^2 / 18)'),{P:8,O:2}),Math.sqrt(2));
 for(const word of ['lub','or']){const result=parseMath(`SD = sqrt((P - O)^2 / 18) ${word} SD = (P - O) / 4.24`);assert.equal(result.type,'row');assert.equal(result.children[1].value,` ${word} `);}
});
test('CPM worked example matches inclusive day numbering in both languages',()=>{
 const guides=JSON.parse(fs.readFileSync(new URL('../data/tool-guides.json',import.meta.url)));
 for(const lang of ['pl','en']){
  const rows=guides.cpm[lang].sections[2].rows;
  for(const [, ,duration,es,ef,ls,lf,tf] of rows){assert.equal(+ef,+es+(+duration)-1);assert.equal(+ls,+lf-(+duration)+1);assert.equal(+tf,+ls-(+es));assert.equal(+tf,+lf-(+ef));}
  assert.equal(rows[0][3],'1');assert.equal(rows.at(-1)[4],'8');
  assert.ok(guides.communication[lang].sections[1].formulas.includes('L = n × (n - 1) / 2'));
 }
});
