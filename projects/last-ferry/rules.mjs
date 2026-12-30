const start=l=>({l,g:[[2,4,5,8,3],[3,4,6,10,7],[5,2,7,8,6]][l],cap:[10,17,23][l],p:[],t:[3,3,4][l]})
const used=s=>s.p.reduce((a,i)=>a+s.g[i],0)
const step=(s,i)=>({...s,p:[...s.p,i],t:s.t-1})
const labels=s=>s.g.map((x,i)=>s.p.includes(i)?'':'+'+x)
const won=s=>used(s)===s.cap
const lost=s=>!won(s)&&(used(s)>s.cap||!s.t)
const status=s=>won(s)?'Full boat. Happy New Year!':lost(s)?used(s)>s.cap?'Too many aboard. Swap a party.':'The bell rang with seats empty.':(s.cap-used(s))+' seats left · '+s.t+' boarding calls until midnight.'

export {start,step,won,lost,status,labels}
