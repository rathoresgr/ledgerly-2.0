/* Runs inside the app's own script scope (see run.js). Synthetic data only: never commit real statements. */
const results=[],ok=(n,c)=>results.push([n,!!c]),near=(a,b)=>Math.abs(a-b)<0.005;
const tot=o=>{let d=0,c=0;o.forEach(t=>t.amt<0?d-=t.amt:c+=t.amt);return{d,c}};
const A=`Date,Narration,Withdrawal Amt.,Deposit Amt.,Closing Balance
01/04/2026,SALARY ACME,,50000.00,60000.00
02/04/2026,UPI/DR/123456789012/SWIGGY/YESB/swiggy@ybl/P,450.50,,59549.50
03/04/2026,UPI/DR/223456789012/UBER INDIA/YESB/uber@ybl/P,300.00,,59249.50
05/04/2026,IRCTC TICKET,1200.00,,58049.50`;
const B=`Date,Description,Amount,Type,Balance
10/05/2026,NETFLIX.COM,649.00,DR,3801.00
09/05/2026,REFUND AMAZON,200.00,CR,4450.00
08/05/2026,SWIGGY ORDER,250.00,DR,4250.00
07/05/2026,ATM WDL,500.00,DR,4500.00
06/05/2026,SALARY,3000.00,CR,5000.00`;
const C=B.replace('NETFLIX.COM,649.00,DR','NETFLIX.COM,649.00,CR').replace('SWIGGY ORDER,250.00,DR','SWIGGY ORDER,250.00,CR');
const D=`Date,Description,Amount
2026-06-01,SALARY,40000
2026-06-02,BIGBASKET,-1500.75`;
const E=`Date,Description,Amount
2026-06-01,STARBUCKS COFFEE,-200
2026-06-01,STARBUCKS COFFEE,-200`;
const G=`Date,Description,Amount
2026-06-01,SALARY,40000
2026-06-02,UPI/DR/123456789012/RAJESH KU/SBIN/rajesh@ybl/Pay,-500
2026-06-03,UPI/DR/223456789012/RAJESH KU/SBIN/rajesh@ybl/Pay,-300`;
const CARD=`Date,Description,Amount
05/03/2026,SWIGGY ORDER,450.00
06/03/2026,AMAZON PAY INDIA,1200.00
10/03/2026,PAYMENT RECEIVED THANK YOU,5000.00 Cr
12/03/2026,MAKEMYTRIP FLIGHT,8000.00`;
const BANKC=`Date,Description,Debit,Credit
01/03/2026,SALARY,,50000.00
15/03/2026,UPI/DR/123456789012/CRED Club/UTIB/cred.club@/pay,5000.00,
20/06/2026,UPI/DR/323456789012/CRED Club/UTIB/cred.club@/pay,7000.00,`;
const F=`Date,Description,Amount
2026-06-01,A SHOP,-0.10
2026-06-02,A SHOP,-0.10
2026-06-03,A SHOP,-0.10
2026-06-04,PAY,1.00`;
globalThis.__p=(async()=>{
 let o=parse(A);ok('A withdrawal/deposit columns',o.length===4&&near(tot(o).d,1950.5)&&near(tot(o).c,50000)&&/passed/.test(o.recon));
 ok('A categories',o.find(t=>/SWIGGY/.test(t.desc)).cat==='Food & Dining'&&o.find(t=>/IRCTC/.test(t.desc)).cat==='Travel'&&o.find(t=>/UBER/.test(t.desc)).cat==='Transport');
 o=parse(B);ok('B newest-first, Type column',/newest-first/.test(o.recon)&&near(tot(o).d,1399)&&near(tot(o).c,3200));
 T=o;crunch();ok('B refund is not income; net spend',near(M.income,3000)&&near(M.spend,1199)&&o.find(t=>/ATM/.test(t.desc)).cat==='Cash');
 o=parse(C);ok('C wrong DR/CR labels corrected by balance chain',/corrected the debit\/credit direction of 2/.test(o.recon)&&near(tot(o).d,1399)&&near(tot(o).c,3200));
 o=parse(D);ok('D signed amount, no balance',near(tot(o).d,1500.75)&&near(tot(o).c,40000)&&/No balance/.test(o.recon));
 o=parse(E);ok('E identical same-day rows are kept',merge([],o).length===2&&merge(merge([],o),o).length===2);
 ok('A re-import adds no duplicates',merge(parse(A),parse(A)).length===4);
 T=parse(F);crunch();ok('F exact paise arithmetic (0.1+0.1+0.1)',M.spend===0.3);
 SRC={};FULL=T=parse(BANKC);crunch();ok('bank alone: both card bills counted, nudge amount known',near(M.spend,12000)&&near(M.ccBills,12000)&&M.ccCovered===0);
 const bk=parse(BANKC);tagSource(bk,'bank.csv','bank');const cd=parse(CARD);tagSource(cd,'card.csv','card');FULL=T=merge(merge([],bk),cd);crunch();
 ok('card statement: purchases counted, card payment is not income',near(M.income,50000)&&cd.filter(t=>t.amt<0).length===3&&cd.find(t=>/PAYMENT/.test(t.desc)).cat==='Card Payment');
 ok('card bill covered by card statement is not counted twice; uncovered bill still is',near(M.spend,9650+7000)&&near(M.ccCovered,5000)&&near(M.ccBills,7000));
 ok('statement type detection',detectKind('Credit Card Statement Minimum Amount Due Payment Due Date',cd)==='card'&&detectKind('IFSC MICR Account Number',bk)==='bank');
 SRC={};RULEMAP={};RULEX={};FULL=T=parse(G);crunch();RV=reviewList();ok('review list: unnamed payee with full narration',RV.length===1&&RV[0].m==='RAJESH KU'&&near(RV[0].s,800)&&RV[0].ex.length>=1&&/RAJESH KU/.test(RV[0].ex[0]));
 ok('insights come from engine numbers',insights().every(s=>typeof s==='string')&&insights().some(s=>/%/.test(s)));
 await setCat('RAJESH KU','Health');ok('naming a payee recategorises all its payments',T.every(t=>t.amt>0||t.cat==='Health')&&M.byCat[0][0]==='Health');
 KEY=null;SRC={};
 const m0=RV[0].m;RULEMAP={};RULEX={};FULL=T=parse(G);await setCat(m0,'Transfers');ok('a payee filed under Transfers is not asked about again',reviewList().length===0);
 RULEMAP={};RULEX={};FULL=T=parse(G);await setCat(m0,'Other');ok('a payee left as Other is not asked about again',reviewList().length===0);
 await newVault('correct horse battery');RULEMAP['KU RAJESH']='Health';delete RULEMAP[m0];RULEX={};await seal();KEY=null;META=null;RULEMAP={};RULEX={};let back2=await unseal('correct horse battery');FULL=T=back2;
 ok('saved answers survive a change in how payee names are derived',RULEMAP[m0]==='Health'&&back2.find(t=>/RAJESH/.test(t.desc)).cat==='Health'&&reviewList().length===0);KEY=null;META=null;
 SRC={};const ya=[];for(let m=1;m<=12;m++)ya.push(`2026-${String(m).padStart(2,'0')}-15,GROCERY ${m},-100`);const A1=parse('Date,Description,Amount\n'+ya.join('\n')),B1=parse('Date,Description,Amount\n2026-03-05,CAFE,-50\n2026-03-20,CAFE,-60');tagSource(A1,'year.csv','bank');tagSource(B1,'month.csv','bank');
 FULL=merge(A1,B1);PER='all';applyPeriod();ok('all data shows every statement',T.length===14&&uneven());
 PER='common';applyPeriod();crunch();ok('same period keeps only the overlap of all statements',T.length===3&&near(M.spend,210)&&perRange()[0]===Date.UTC(2026,2,5));
 PER='m:2026-03';applyPeriod();ok('a single month is scoped correctly',T.length===3);PER='l3';applyPeriod();ok('last 3 months counts back from the latest date',T.length===3&&FULL.length===14);PER='all';applyPeriod();
 FULL=T=parse(A);RULEMAP={};RULEX={};await newVault('correct horse battery staple');const s=localStorage.getItem(VK);
 ok('vault holds only ciphertext',!/SWIGGY|50000|salary/i.test(s));
 KEY=null;META=null;const back=await unseal('correct horse battery staple');ok('vault round-trip',back.length===4&&near(back[0].amt,50000));
 let bad=false;try{await unseal('wrong passphrase!!')}catch(e){bad=true}ok('wrong passphrase rejected',bad);
})();
