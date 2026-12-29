import {createElement as h,type ReactNode} from "react";
import {parseMath,type MathNode} from "@/lib/math-expression";
function render(node:MathNode,key:string):ReactNode{
 switch(node.type){
  case 'row':return h('mrow',{key},...node.children.map((child,i)=>render(child,key+'-'+i)));
  case 'fraction':return h('mfrac',{key},render(node.numerator,key+'-n'),render(node.denominator,key+'-d'));
  case 'power':return h('msup',{key},render(node.base,key+'-b'),render(node.exponent,key+'-e'));
  case 'sqrt':return h('msqrt',{key},render(node.child,key+'-r'));
  case 'group':return h('mrow',{key},h('mo',null,'('),render(node.child,key+'-g'),h('mo',null,')'));
  case 'operator':return h('mo',{key},node.value);
  case 'text':{
   const value=node.value;
   if(/^[0-9][0-9\s,.]*%?$/.test(value))return value.endsWith('%')?h('mrow',{key},h('mn',null,value.slice(0,-1)),h('mo',null,'%')):h('mn',{key},value);
   return h(/^[A-Za-zΑ-Ωα-ωσλ][A-Za-z0-9_]*$/.test(value)?'mi':'mtext',{key},value);
  }
 }
}
export function MathFormula({value}:{value:string}){
 return <span className="math-display" data-math-value={value} tabIndex={0}>{h('math',{className:'math-expression',display:'inline',displaystyle:'true','aria-label':value},render(parseMath(value),'formula'))}</span>;
}

export const evmFormulaValues = [
  "PV = wartość planowana według planu bazowego",
  "EV = % zrealizowanych prac x BAC",
  "CV = EV - AC",
  "CPI = EV / AC",
  "SV = EV - PV",
  "SPI = EV / PV",
  "EAC = BAC / CPI",
  "ETC = EAC - AC",
  "VAC = BAC - EAC",
  "TCPI = (BAC - EV) / (BAC - AC)"
];

export const evmFormulaValuesEn = [
  "PV = planned value from the baseline",
  "EV = % of completed work x BAC",
  "CV = EV - AC",
  "CPI = EV / AC",
  "SV = EV - PV",
  "SPI = EV / PV",
  "EAC = BAC / CPI",
  "ETC = EAC - AC",
  "VAC = BAC - EAC",
  "TCPI = (BAC - EV) / (BAC - AC)"
];

export const pertFormulaValues = [
  "E = (O + 4 x R + P) / 6",
  "σ = (P - O) / 6",
  "V = ((P - O) / 6)^2",
  "T = (O + R + P) / 3"
];

