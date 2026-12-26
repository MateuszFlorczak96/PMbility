import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEvm} from '../lib/evm.ts';
test('baseline example gives standard EVM indicators',()=>{
 const r=calculateEvm(100000,50000,55,45000);
 assert.ok(Math.abs(r.EV-55000)<1e-8);
 for(const [key,value]of Object.entries({CV:10000,CPI:1.2222222222222222,SV:5000,SPI:1.1,EAC:81818.18181818182,ETC:36818.18181818182,VAC:18181.81818181818,TCPI:.8181818181818182}))assert.ok(Math.abs(r[key]-value)<1e-8,key);
});
test('PV is independent of elapsed time and earned value',()=>{
 const r=calculateEvm(100000,30000,55,45000);assert.equal(r.PV,30000);assert.ok(Math.abs(r.SPI-1.8333333333333)<1e-8);
});
test('zero denominators return undefined indicators, never misleading zero or Infinity',()=>{
 const zero=calculateEvm(100000,0,0,0);for(const key of ['CPI','SPI','EAC','ETC','VAC'])assert.ok(Number.isNaN(zero[key]),key);
 assert.ok(Number.isNaN(calculateEvm(100000,50000,55,100000).TCPI));
 assert.ok(Number.isNaN(calculateEvm(100000,50000,55,120000).TCPI));
 assert.equal(calculateEvm(100000,50000,0,45000).CPI,0);
});
test('rejects invalid budgets, non-finite numbers, invalid PV and completion',()=>{
 for(const args of [[0,0,0,0],[100,101,0,0],[100,-1,0,0],[100,0,101,0],[100,0,-1,0],[100,0,0,-1],[Infinity,0,0,0],[100,0,NaN,0]])assert.throws(()=>calculateEvm(...args),RangeError);
});
