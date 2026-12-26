export function calculateEvm(BAC:number,PV:number,completed:number,AC:number){
 if(![BAC,PV,completed,AC].every(Number.isFinite)||BAC<=0||PV<0||PV>BAC||AC<0||completed<0||completed>100)throw new RangeError('Invalid EVM inputs');
 const divide=(a:number,b:number)=>b===0?Number.NaN:a/b;
 const EV=completed/100*BAC,CV=EV-AC,CPI=divide(EV,AC),SV=EV-PV,SPI=divide(EV,PV),EAC=divide(BAC,CPI),ETC=EAC-AC,VAC=BAC-EAC,TCPI=BAC<=AC?Number.NaN:divide(BAC-EV,BAC-AC);
 return {BAC,PV,EV,AC,CV,CPI,SV,SPI,EAC,ETC,VAC,TCPI};
}
