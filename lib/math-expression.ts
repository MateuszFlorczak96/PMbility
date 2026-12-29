export type MathNode =
 | {type:'text'|'operator';value:string}
 | {type:'row';children:MathNode[]}
 | {type:'fraction';numerator:MathNode;denominator:MathNode}
 | {type:'power';base:MathNode;exponent:MathNode}
 | {type:'sqrt'|'group';child:MathNode};
function outerGroup(value:string){if(value[0]!=='('||value.at(-1)!==')')return false;let depth=0;for(let i=0;i<value.length;i++){if(value[i]==='(')depth++;if(value[i]===')')depth--;if(depth===0&&i<value.length-1)return false;}return depth===0;}
function operators(value:string,chars:string){let depth=0;const indices:number[]=[];for(let i=0;i<value.length;i++){if(value[i]==='(')depth++;else if(value[i]===')')depth--;else if(depth===0&&chars.includes(value[i])&&i>0&&i<value.length-1)indices.push(i);}return indices;}
export function parseMath(input:string):MathNode{
 const s=input.trim().replace(/\s+x\s+/g,' × ').replace(/−/g,'-').replace(/>=/g,'≥').replace(/<=/g,'≤');
 // Only explicit formula strings enter this parser; labels and normal prose are not rewritten.
 let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;if(s[i]===')')depth--;if(depth===0){const match=s.slice(i).match(/^\s+(lub|or)\s+/);if(match)return {type:'row',children:[parseMath(s.slice(0,i)),{type:'text',value:' '+match[1]+' '},parseMath(s.slice(i+match[0].length))]};}}
 const relations=operators(s,'=<>≤≥');if(relations.length){let start=0;const children:MathNode[]=[];for(const i of relations){children.push(parseMath(s.slice(start,i)),{type:'operator',value:s[i]});start=i+1;}children.push(parseMath(s.slice(start)));return {type:'row',children};}
 const sums=operators(s,'+-').filter(i=>/\s/.test(s[i-1])||/\s/.test(s[i+1])||s[i-1]===')');if(sums.length){const i=sums[sums.length-1];return {type:'row',children:[parseMath(s.slice(0,i)),{type:'operator',value:s[i]==='-'?'−':'+'},parseMath(s.slice(i+1))]};}
 const products=operators(s,'/×÷');if(products.length){const i=products[products.length-1],left=parseMath(s.slice(0,i)),right=parseMath(s.slice(i+1));return s[i]==='/'||s[i]==='÷'?{type:'fraction',numerator:left,denominator:right}:{type:'row',children:[left,{type:'operator',value:'×'},right]};}
 const powers=operators(s,'^');if(powers.length){const i=powers[0];return {type:'power',base:parseMath(s.slice(0,i)),exponent:parseMath(s.slice(i+1))};}
 if(s.startsWith('sqrt(')&&outerGroup(s.slice(4)))return {type:'sqrt',child:parseMath(s.slice(5,-1))};
 if(outerGroup(s))return {type:'group',child:parseMath(s.slice(1,-1))};
 return {type:'text',value:s};
}
