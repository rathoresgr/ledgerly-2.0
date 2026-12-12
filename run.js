const fs=require('fs'),vm=require('vm'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1],cases=fs.readFileSync(path.join(__dirname,'cases.js'),'utf8');
const P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':P,set:()=>true,apply:()=>P});
const store={},ctx={document:{querySelector:()=>P,querySelectorAll:()=>[],createElement:()=>P,addEventListener(){}},navigator:{onLine:true},performance:{getEntriesByType:()=>[]},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 addEventListener(){},scrollTo(){},scrollY:0,console,TextEncoder,TextDecoder,atob,btoa,setTimeout,clearTimeout,crypto:require('crypto').webcrypto};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(js+'\n'+cases+'\n;globalThis.__r=results;',ctx);
ctx.__p.then(()=>{let bad=0;for(const[n,p]of ctx.__r){console.log((p?'PASS ':'FAIL ')+n);if(!p)bad++}console.log(bad?`\n${bad} failed`:`\nall ${ctx.__r.length} passed`);process.exit(bad?1:0)}).catch(e=>{console.error(e);process.exit(1)});
