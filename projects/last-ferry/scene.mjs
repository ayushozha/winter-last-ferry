const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const gold='#ffca65',night='#0c2036',hull='#e6563a',lit='#fff6d6'
 const n=s.p.reduce((a,i)=>a+s.g[i],0)
 return sky('#101534','#965a80')+stars(77,lit,230)+dot(564,91,53,lit)+dot(545,75,47,'#34284b')+repeat(n===s.cap?6:2,i=>at(91+103*i,70+(i%3)*41,repeat(12,j=>at(0,0,rect(0,20,4,23,i%2?gold:'#6dfbea',2),j*30))))+repeat(21,i=>at(i*34,239,rect(0,-(i*19)%99,33,126,night)+repeat(3,k=>rect(8+k*8,18-(i*19)%99,4,12,gold))))+rect(0,295,700,225,'#105273')+repeat(55,i=>rect((123*i)%688,303+(33*i)%207,12+(i*7)%49,4,i%3?'#367d91':gold,2))+at(n===s.cap?36:0,0,path('M61 353H628L552 425H131Z',hull,night,6)+path('M97 390H594L558 427H130Z',night)+rect(117,246,436,104,lit,10)+rect(109,231,452,16,hull,8)+rect(268,181,136,54,lit,8)+rect(257,170,158,15,hull)+repeat(4,i=>rect(279+31*i,192,24,26,night,4))+repeat(s.cap,i=>rect(131+i%12*34,258+42*Math.floor(i/12),26,33,i<n?gold:night,8)+(i<n?dot(144+i%12*34,269+42*Math.floor(i/12),6,night)+rect(135+i%12*34,276+42*Math.floor(i/12),18,13,night,6):''))+txt('31 DEC',333,381,24,lit))+txt(n+' / '+s.cap,350,103,58,lit)
}

export {scene}
