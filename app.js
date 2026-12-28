const cases=[
['daily','Daily product monitor','Find high-traffic products with weak engagement and inspect their peer benchmarks.','Product','I matched product pages to a catalog and designed a daily review queue for the merchandising team.'],
['voice','Voice of the customer','Compare purchase barriers across months and inspect sample conversations.','Research','I grouped pre-sale conversations by the decision customers were trying to make. Each conversation has one primary topic.'],
['sku','Traffic & profitability','Select a product to trace its traffic efficiency through to operating margin.','Product','I linked product analytics with financial records so category managers could examine traffic and profit together.'],
['funnel','Conversion funnel','Trace checkout losses by device and prioritize the next product test.','Growth','I separated changes in device mix from changes in conversion at each step.'],
['ads','Advertising measurement','Reconcile platform conversions with matched orders before changing budgets.','Growth','I compared campaign-level reporting with matched orders and reviewed the effect on budget decisions.'],
['loyalty','Loyalty experiment','Size a controlled test and weigh repeat purchases against reward costs.','Research','I designed a customer-level holdout test for an incentive offered after the first order.'],
['mix','Portfolio performance','Map revenue against margin to prioritize product investments.','Strategy','I built a portfolio view using the median product revenue and the revenue-weighted operating margin.'],
['calendar','Pricing & promotions','Explore the campaign calendar and compare realized prices by product.','Strategy','I aligned event timing with price changes to give the commercial team context for sales shifts.'],
['review','Weekly business review','Follow a trading update from daily sales to the next operating decision.','Strategy','I condensed the daily monitor into a weekly briefing for business leads.'],
['paths','Attribution paths','Compare first-touch and last-touch credit across customer journeys.','Growth','I mapped touchpoint sequences to understand how attribution rules change channel rankings.'],
['test','Bundle page experiment','Compare cart activity and purchase rates before a rollout.','Product','I reviewed first-day product experiments and distinguished early signals from rollout evidence.'],
['partners','Partnership valuation','Stress-test a campaign proposal with three exposure scenarios.','Strategy','I modeled the media value of a pop-up partnership and tested the assumptions behind it.'],
['audience','Customer segments','Explore purchase patterns and design a message for each audience.','Research','I translated shopping behavior into hypotheses for targeted offers.'],
['market','Competitive landscape','Benchmark five fictional brands on category reach and paid traffic mix.','Research','I compared market positions to prioritize competitor research.'],
['drivers','Revenue driver tree','Decompose the weekly revenue change into traffic and conversion effects.','Strategy','I traced revenue changes to operational drivers before recommending an action.']
]
const $=id=>document.getElementById(id), sum=a=>a.reduce((x,y)=>x+y,0),n=x=>Math.round(x).toLocaleString('en-US'),money=x=>'$'+n(x),pct=x=>(x*100).toFixed(1)+'%',markets=['United States','Japan','Germany','United Kingdom'],names=['Arc Mini','Arc Max','Field One','Field Pro','Peak Air','Peak XL','Link Duo','Link Go'],topics=['Compatibility','Delivery timing','Price & offers','Stock availability','Returns','Warranty'],quotes=['Will this adapter work with my existing kit?','I need delivery by Friday for a trip.','Can I use my welcome credit on a bundle?','When will the compact model return?','Can I return one item from a set?','Does coverage include the charging cable?'],actions=['Add a compatibility guide beside the selector.','Show a delivery estimate before checkout.','Explain offer eligibility on the product page.','Test a restock alert for popular variants.','Clarify the bundle return policy.','Link accessory coverage from the product page.']
let market=0,day=13,selected=1,device=0,month=5,topic=0,filter='All',period=1
const noise=i=>Math.abs(Math.sin(i*17.13+1.1)), months=['Jan','Feb','Mar','Apr','May','Jun']
function data(d=day){return names.map((name,i)=>{
const r=noise(d*9+i+market*20),views=Math.round((760+2400*r+1900*(i===1))*(1-market*.1)),cart=Math.round(views*([.12,.049,.096,.14,.07,.104,.101,.13][i]+.018*r)),pay=Math.round(cart*(.47+.18*r)),orders=Math.round(pay*(.48+.16*r)),list=[65,114,95,138,72,159,48,57][i],off=d===4||d===5?.15:d>=10&&i%2===0?.2:0,price=list*(1-off),sales=price*orders,margin=([.24,.18,.15,.32,.11,.21,.29,.16][i]-.65*off+.04*r)
return {name,i,views,cart,pay,orders,list,off,price,sales,margin,profit:sales*margin,time:Math.round(30+54*r-(i===1?15:0)),peer:i<4?'Core':'Accessories'}
})}
const total=(a,k)=>sum(a.map(x=>x[k])),svg=(b,w=320,h=108)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`,rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`
function preview(i,dark=false){
let c=dark?'#bbf58e':['#147263','#5254a0','#b35929'][i%3],b=''
for(let j=0;j<4;j++)b+=rect(14,16+j*25,292,1,dark?'#34594f':'#00000011')
if(i===2||i===6)for(let j=0;j<12;j++)b+=`<circle cx="${28+j*23}" cy="${18+noise(j+i)*65}" r="${5+j%4*3}" fill="${c}" opacity="${.45+j%3*.22}"/>`
else if(i===1||i===3)for(let j=0;j<5;j++)b+=rect(18+(i===3?j*24:0),10+j*19,280-j*48,13,c+(j%2?'99':'ff'))
else if(i===7)for(let j=0;j<42;j++)b+=rect(15+j%14*21,15+Math.floor(j/14)*28,17,23,c+(j%4?'36':'ff'))
else if(i===5||i===8)for(let z=0;z<2;z++)b+=`<polyline fill="none" stroke="${c}" opacity="${z?.45:1}" stroke-width="3" points="${Array.from({length:14},(_,j)=>[16+j*22,73+noise(j+z)*20-j*(z?2:5)]).join(' ')}"/>`
else for(let j=0;j<16;j++){let v=18+noise(j+i*3)*44+j*1.4;b+=rect(15+j*18,96-v,13,v,c+(j%3?'aa':'ff'))}
return svg(b)}
function home(){
$('app').innerHTML=`<div class="hero"><div><small>Singapore &nbsp; / &nbsp; Product analytics portfolio</small><h1>Daniel Ding</h1><p>I study how people shop online and build tools that help teams decide where to invest. My work spans advertising measurement and product experiments.</p><p class="muted">NUS · Master of Technology in Enterprise Business Analytics</p></div><a class="feature" href="#sku"><small>Featured work &nbsp; / &nbsp; 03</small><h2>Traffic & profitability</h2>${preview(2,true)}<div class="row">Explore the linked charts <b>↗</b></div></a></div>
<section id="work"><div class="row"><h2>Selected work</h2><small>15 interactive studies · Synthetic data</small></div><div class="controls">${['All','Product','Growth','Research','Strategy'].map(x=>`<button class="${x===filter?'active':''}" onclick="filter='${x}';home()">${x}</button>`).join('')}</div><div class="grid">${cases.map(([id,title,desc,tag],i)=>filter==='All'||filter===tag?`<a class="tile" href="#${id}">${preview(i)}<div class="row"><small>${String(i+1).padStart(2,'0')} / ${tag}</small>↗</div><h3>${title}</h3><p>${desc}</p></a>`:'').join('')}</div></section>
<section id="about" class="box"><small>About the work</small><h2>From customer evidence to product decisions</h2><p>At Jackery, I worked on global e-commerce analytics and automated reporting. At Panda Ex Sea, I used customer conversations to design an AI support workflow. I’m pursuing a credit-bearing internship in Singapore from 15 March to 6 August 2027.</p><p>These studies recreate my analytical methods with fictional products and generated examples. All amounts are in USD. The findings illustrate decisions in the demo.</p><a href="https://www.linkedin.com/in/yuxiang-ding-489647334/">Connect on LinkedIn ↗</a></section>`}
const box=(title,b)=>`<div class="box"><h3>${title}</h3>${b}</div>`,pair=(a,b)=>`<div class="pair">${a+b}</div>`,note=s=>`<div class="note">${s}</div>`,kpi=(...a)=>`<div class="grid kpi">${a.map(([k,v])=>`<div class="box"><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>`,table=(h,a)=>`<div class="box scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${a.map(r=>'<tr>'+r.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`,pick=(title,arr,v,key)=>`<label>${title} <select onchange="${key}=+this.value${key==="month"?"+1":""};render()">${arr.map((x,i)=>`<option value="${i}" ${v===i?'selected':''}>${x}</option>`).join('')}</select></label>`,bars=(labels,values,fmt=n)=>labels.map((x,i)=>`<div class="bar"><div class="row">${x}<em>${fmt(values[i])}</em></div><i style="width:${100*values[i]/Math.max(...values)}%"></i></div>`).join('')
const dates=Array.from({length:14},(_,i)=>'Jun '+(i+1))
function daily(a){
let rows=a.map(x=>{let peers=a.filter(y=>x.peer===y.peer&&x!==y),v=[x.cart/x.views,x.orders/x.views,x.time],ref=[total(peers,'cart')/total(peers,'views'),total(peers,'orders')/total(peers,'views'),total(peers,'time')/3],weak=v.filter((s,i)=>s<.8*ref[i]).length;return {x,v,ref,weak,flag:x.views>=1800&&weak>=2}}).sort((p,q)=>q.flag-p.flag||q.x.views-p.x.views)
return kpi(['Page views',n(total(a,'views'))],['Orders',n(total(a,'orders'))],['Priority',rows.filter(r=>r.flag).length])+note('Review pages with at least 1,800 views and two metrics more than 20% below peers. Expand a product to see the comparison.')+box('Daily review queue',rows.map(({x,v,ref,flag},i)=>`<details ${i===0?'open':''}><summary>${x.name} · ${n(x.views)} views · ${flag?'Priority review':'Monitor'}</summary><p>${x.peer} group · Benchmark excludes this product.</p>${table(['Metric','Product','Peers'],['Cart adds / view','Orders / view','Time on page'].map((s,j)=>[s,...[v[j],ref[j]].map(t=>j===2?n(t)+' s':pct(t))]))}<p>${flag?'Inspect the variant selector and compare mobile load times before changing traffic allocation.':'Track performance against the same group tomorrow.'}</p></details>`).join(''))}
function voice(){
const counts=m=>topics.map((_,i)=>Math.round((45+noise(i+m*9+market)*135+(i===1?m*26:0))*(1-market*.1))),v=counts(month),prev=counts(month-1),diff=v[topic]-prev[topic]
return kpi(['Conversations',n(sum(v))],['Topic share',pct(v[topic]/sum(v))],['Monthly change',(diff>0?'+':'')+diff])+note(`${topics[topic]} accounts for ${v[topic]} conversations in ${months[month]}. ${actions[topic]}`)+pair(box('Purchase barriers',bars(topics,v)),box(topics[topic]+' · Monthly volume',bars(months.slice(0,month+1),months.slice(0,month+1).map((_,m)=>counts(m)[topic]))+`<small>Illustrative conversation</small><p>“${quotes[topic]}”</p>`))+table(['Topic',months[month-1],months[month],'Share'],topics.map((t,i)=>[t,n(prev[i]),n(v[i]),pct(v[i]/sum(v))]))}
function scatter(a,m){
let xs=a.map(x=>m?x.sales:x.views/total(a,'views')),ys=a.map(x=>m?x.margin:x.sales/x.views),sort=xs.slice().sort((a,b)=>a-b),mx=(sort[3]+sort[4])/2,my=m?total(a,'profit')/total(a,'sales'):total(a,'sales')/total(a,'views'),X=v=>32+v/Math.max(...xs)*320,Y=v=>210-(v+.06)/(Math.max(...ys)+.06)*173
let b=`<path d="M28 16V216H382" fill="none" stroke="#acbbb6"/><path d="M${X(mx)} 18V215 M28 ${Y(my)}H380" stroke="#73908a" stroke-dasharray="4 4"/>`
for(let i of [...a.map(x=>x.i).filter(i=>i!==selected),selected])b+=`<circle data-id="${i}" cx="${X(xs[i])}" cy="${Y(ys[i])}" r="${5+12*Math.sqrt(a[i].sales/Math.max(...a.map(x=>x.sales)))}" fill="${i===selected?'#ec8d35':'#187663'}" opacity="${i===selected?1:.65}"><title>${names[i]}</title></circle>`
return box(m?'Revenue × operating margin':'View share × revenue per view',svg(b+`<text x="29" y="13" font-size="12">${m?'Margin':'USD / view'} ↑</text><text x="378" y="235" text-anchor="end" font-size="12">${m?'Revenue (USD)':'Share of views'} →</text>`,400,244)+`<p class="muted">Orange · ${names[selected]} · ${m?money(xs[selected]):pct(xs[selected])} / ${m?pct(ys[selected]):'$'+ys[selected].toFixed(2)}</p>`)}
function products(a,m){
let x=a[selected],ref=total(a,'profit')/total(a,'sales')
return kpi(['Revenue',money(x.sales)],['Margin',pct(x.margin)],['View share',pct(x.views/total(a,'views'))])+note(`${x.name} · ${x.margin<ref?'Review fulfillment costs before adding paid traffic.':'Test a small traffic increase and track incremental profit.'} Portfolio margin is ${pct(ref)}.`)+pair(m?box('Revenue by product',bars(names,a.map(x=>x.sales),money)):scatter(a,false),scatter(a,true))+`<p class="muted">Select a bubble or product. Area scales with revenue. Dashed lines show the horizontal metric’s median and the vertical metric’s weighted average.</p>`+table(['Product','Views','Revenue','Profit','Margin'],a.map(y=>[`<button onclick="choose(${y.i})">${y.name}</button>`,n(y.views),money(y.sales),money(y.profit),pct(y.margin)]))}
function choose(i){selected=i;render()}
function funnel(a){
let all=['views','cart','pay','orders'].map(k=>total(a,k)),mob=all.map((v,i)=>Math.round(v*([.75,.71,.61,.58][i]-market*.02))),desk=all.map((v,i)=>v-mob[i]),v=[mob,desk][device],labels=['Views','Cart adds','Checkouts','Orders']
return kpi(['Views',n(v[0])],['Orders',n(v[3])],['Order rate',pct(v[3]/v[0])])+note(`Mobile checkout starts trail the desktop cart-to-checkout rate by ${n(mob[1]*desk[2]/desk[1]-mob[2])} at current cart volume. Test a shorter mobile cart page and monitor order value.`)+pair(box('Mobile',bars(labels,mob)),box('Desktop',bars(labels,desk)))+table(['Stage','Volume','Step rate','Lost at step'],v.map((x,i)=>[labels[i],n(x),i?pct(x/v[i-1]):'Entry',i?n(v[i-1]-x):'']))}
function ads(){
let r=['Brand search','Discovery','Retargeting','Shopping','Prospecting'].map((name,i)=>{let cost=870+330*i,orders=Math.round((42+noise(market+i)*70)),p=orders+[3,19,12,2,1][i],val=86+i*8;return {name,cost,orders,p,val}}),p=total(r,'p'),o=total(r,'orders')
return kpi(['Reported',p],['Matched',o],['Gap',pct(1-o/p)])+note('Discovery has the largest order gap. Audit event deduplication and attribution windows before expanding spend.')+table(['Campaign','Spend','Platform','Matched','Reported ROAS','Matched ROAS'],r.map(x=>[x.name,money(x.cost),x.p,x.orders,...[x.p,x.orders].map(v=>(v*x.val/x.cost).toFixed(2)+'×')]))+box('Measurement boundary','Each campaign has a fixed synthetic order value. ROAS divides attributed revenue by spend. A randomized holdout would measure incremental lift.')}
let lift=15,cost=3,rate=6
function slider(label,key,val,min,max,step=1){return `<label>${label} <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" oninput="${key}=+this.value;updateCalc()"></label>`}
function updateCalc(){
let d=lift/100,p=rate/100,q=p+d/10,avg=(p+q)/2,size=Math.ceil((1.96*Math.sqrt(2*avg*(1-avg))+.84*Math.sqrt(p*(1-p)+q*(1-q)))**2/(q-p)**2),profit=10000*((q-p)*40-q*cost)
$('calc').innerHTML=kpi(['Target rate',pct(q)],['Per arm',n(size)],['Net / 10k',money(profit)])+note(`${rate}% baseline · ${(lift/10).toFixed(1)} pp lift · $${cost} per repeat buyer. ${profit>0?'Run the pilot and verify incremental profit before expanding.':'Reduce the reward or raise the expected lift before launch.'}`)+box('Pre-registered decision rule','Randomize first-time buyers equally. Measure repeat purchases on days 8 to 90. Roll out only with a statistically significant lift and positive incremental profit. The estimate uses a two-sided 5% significance level and 80% power for independent proportions. Each additional order contributes $40 before rewards.')}
function loyalty(){return box('Plan a test',`<div class="controls">${slider('Baseline %','rate',rate,2,15)}${slider('Lift (tenths of a point)','lift',lift,5,40)}${slider('Reward $','cost',cost,1,15)}</div>`)+'<div id="calc"></div>'}
function calendar(){
let a=dates.map((d,i)=>data(i)[selected]),x=a[day]
return kpi(['List price',money(x.list)],['Sales price','$'+x.price.toFixed(2)],['Discount',pct(x.off)])+note(`${names[selected]} · ${dates[day]} · ${x.off?'Check contribution margin during the offer.':'Use full-price days as a comparison period.'} Select a day below.`)+box('June promotion calendar',`<div class="controls dots">${a.map((v,i)=>`<button class="${i===day?'active':''}" onclick="day=${i};render()">${i+1} · ${v.off?pct(v.off):'List'}</button>`).join('')}</div>`)+table(['Market','Orders','Average order value','Revenue'],markets.map((m,i)=>{let old=market;market=i;let r=data(day);market=old;return [m,n(total(r,'orders')),money(total(r,'sales')/total(r,'orders')),money(total(r,'sales'))]}))}
const weekly=w=>Array.from({length:7},(_,i)=>data(7*w+i))
function review(){
let a=weekly(period),b=a.flat(),v=a.map(r=>total(r,'sales')),profit=total(b,'profit'),s=sum(v),best=v.indexOf(Math.max(...v)),rank=names.map((name,i)=>({name,v:sum(a.map(r=>r[i].profit))})).sort((a,b)=>b.v-a.v)
return kpi(['Sales',money(s)],['Op. profit',money(profit)],['Margin',pct(profit/s)])+note(`${dates[period*7+best]} led the week with ${money(v[best])} in sales. ${rank[0].name} delivered the most weekly profit. Check stock coverage before the next promotion.`)+pair(box('Sales by day',bars(dates.slice(period*7,period*7+7),v,money)),box('Profit contribution',bars(rank.map(x=>x.name),rank.map(x=>x.v),money)))}
let channel=0,scenario=1,group=0
function paths(){
let ch=['Search','Social','Email','Direct'],rows=[[0,2,124],[1,0,180],[1,2,108],[0,3,145],[2,3,35],[3,0,56]].map(([a,b,v])=>[a,b,Math.round(v*(1+market*.3*noise(a+b)))]),count=j=>ch.map((_,i)=>sum(rows.filter(x=>x[j]===i).map(x=>x[2]))),v=count(channel)
return note(`${ch[v.indexOf(Math.max(...v))]} leads under ${channel?'last':'first'}-touch credit. Review the other model before adjusting budgets.`)+pair(box('First touch',bars(ch,count(0))),box('Last touch',bars(ch,count(1))))+table(['First touch','Last touch','Orders'],rows.map(([x,y,z])=>[ch[x],ch[y],z]))}
function test(){
let a=markets.map((_,i)=>[18500+i*830,19100+i*645]),[x,y]=a[market],u=116+market*8,v=109+market*10,d=v/y-u/x,se=Math.sqrt(u/x*(1-u/x)/x+v/y*(1-v/y)/y)
return kpi(['Sessions',n(x+y)],['Control',pct(u/x)],['Variant',pct(v/y)])+note(`Purchase rate difference · ${(d*100).toFixed(3)} pp. Approximate 95% interval from ${((d-1.96*se)*100).toFixed(3)} to ${((d+1.96*se)*100).toFixed(3)} pp. Continue to the planned sample before deciding.`)+table(['Page','Sessions','Cart adds','Cart rate','Purchases'],[['Original',n(x),960,pct(960/x),u],['Bundle',n(y),922,pct(922/y),v]])+box('Test design','The demo assumes independent sessions and random assignment. In production, use stable customer assignment and verify exposure logging.')}
function partners(){
let r=[.6,1,1.6][scenario],v=[280000,90000,18000].map(x=>x*r),value=v.map((x,i)=>x*[14,22,70][i]/1000),s=sum(value)
return kpi(['Views',n(sum(v))],['Media value',money(s)],['Cost',money(7500)])+note(`Estimated media value covers ${pct(s/7500)} of the fee. Validate impressions and audience overlap with the partner. This is replacement cost, distinct from incremental sales.`)+table(['Placement','Impressions','CPM','Value'],['Creator video','Retail media','Event signage'].map((x,i)=>[x,n(v[i]),money([14,22,70][i]),money(value[i])]))}
let groups=['Starter kit','Core device','Accessory']
function audience(){
let a=groups.map((_,i)=>[2450+market*69+i*120,322+i*60+market*10,81+65*i]),[v,r,add]=a[group]
return kpi(['First buyers',n(v)],['Repeat rate',pct(r/v)],['Cross-sell',pct(add/v)])+note(['Test a setup guide with an accessory recommendation.','Test a compatible add-on offer after delivery.','Test a starter bundle for accessory buyers.'][group])+table(['First purchase','Buyers','Repeat in 90 days','Cross-category buyers'],a.map((z,i)=>[groups[i],...z.map(n)]))+box('Cohort definition','Each first buyer receives a full 90-day observation window. Cross-category buyers are a subset of repeat buyers.')}
function landscape(){
let brands=['Aster','Brook','Cairn','Dune','Elm'],v=brands.map((_,i)=>Math.round(24000+noise(i+market*7)*86000)),p=brands.map((_,i)=>.14+.5*noise(i+market+2))
return note(`${brands[v.indexOf(Math.max(...v))]} leads the comparison set in visits. Inspect landing pages before attributing reach to paid media.`)+pair(box('Share of visits',bars(brands,v.map(x=>x/sum(v)),pct)),box('Paid traffic share',bars(brands,p,pct)))+table(['Brand','Visits','Estimated paid visits'],brands.map((t,i)=>[t,n(v[i]),n(v[i]*p[i])]))}
function drivers(){
let [a,b]=[0,1].map(w=>{let z=weekly(w).flat(),v=total(z,'views'),o=total(z,'orders'),s=total(z,'sales');return [v,o/v,s/o,s]}),c=[(b[0]-a[0])*a[1]*a[2],b[0]*(b[1]-a[1])*a[2],b[0]*b[1]*(b[2]-a[2])]
return kpi(['Week 1',money(a[3])],['Week 2',money(b[3])],['Change',money(sum(c))])+note('Revenue = views × orders per view × average order value. Replace one factor at a time from left to right. The order determines where interactions appear.')+table(['Driver','Week 1','Week 2','Revenue effect'],['Views','Order rate','Order value'].map((s,i)=>[s,[n,pct,money][i](a[i]),[n,pct,money][i](b[i]),money(c[i])]))}
function render(){
let i=cases.findIndex(c=>c[0]===location.hash.slice(1))
if(i<0){home();if(['#work','#about'].includes(location.hash))$(location.hash.slice(1)).scrollIntoView();return}
let [id,title,desc,tag,method]=cases[i],next=cases[(i+1)%cases.length],ctrl=[5,11].includes(i)?'':pick('Market',markets,market,'market')
if([0,2,3,6,7].includes(i))ctrl+=pick('Day',dates,day,'day')
if([2,6,7].includes(i))ctrl+=pick('Product',names,selected,'selected')
if(i===1)ctrl+=pick('Month',months.slice(1),month-1,'month')+pick('Topic',topics,topic,'topic')
if(i===3)ctrl+=pick('Device',['Mobile','Desktop'],device,'device')
if(i===8)ctrl+=pick('Week',['Jun 1–7','Jun 8–14'],period,'period')
if(i===9)ctrl+=pick('Credit',['First touch','Last touch'],channel,'channel')
if(i===11)ctrl+=pick('Scenario',['Conservative','Base','High'],scenario,'scenario')
if(i===12)ctrl+=pick('First order',groups,group,'group')
let body=[daily,voice,a=>products(a,false),funnel,ads,loyalty,a=>products(a,true),calendar,review,paths,test,partners,audience,landscape,drivers][i](data())
$('app').innerHTML=`<section><div class="row"><a href="#work">← All work</a><small>${tag} / ${i+1} of ${cases.length} · Synthetic data</small></div><h1 class="case">${title}</h1><p>${method}</p><div class="controls">${ctrl}</div><div style="display:grid;gap:14px;grid-template-columns:minmax(0,1fr)">${body}</div></section><section class="row"><a href="#work">← Back to portfolio</a><a class="btn" href="#${next[0]}">Next · ${next[1]} →</a></section>`
if(i===5)updateCalc()
document.querySelectorAll('[data-id]').forEach(e=>e.onclick=()=>choose(+e.dataset.id))
}
onhashchange=()=>{filter='All';window.scrollTo(0,0);render()}
render()
