# 用过去 7 天行为给每人选 10 个类目，看次日实际购买的类目有多少在内。12-02 调参，12-03 只测一次
import duckdb,time
t=time.time(); c=duckdb.connect('data/tb.duckdb'); c.execute("set memory_limit='1300MB'; set threads=4; set temp_directory='data/tmp'; set preserve_insertion_order=false")
def prep(D):
    c.execute(f"create or replace table tg as select distinct u,cat from e where b='buy' and d=date '{D}'")
    c.execute(f"create or replace table h as select e.u,e.cat,date '{D}'-d ago,sum((b='pv')::int) pv,sum((b='cart')::int) ca,sum((b='fav')::int) fa,sum((b='buy')::int) bu from e semi join (select distinct u from tg) using(u) where d between date '{D}'-7 and date '{D}'-1 group by 1,2,3")
    n=c.execute("select count(*),count(distinct u),count(distinct case when u in (select u from h) then u end) from tg").fetchone(); print(D,'目标对数/购买者/有历史',n,round(time.time()-t))
    pop=c.execute(f"select count(*) from tg where cat in (select cat from e where b='buy' and d between date '{D}'-7 and date '{D}'-1 group by cat order by count(*) desc limit 10)").fetchone()[0]
    print('  热门类目 召回@10 %.2f%%'%(100*pop/n[0])); return n[0]
def rec(n,wc,wf,wb,dec,name,K=10):
    x=c.execute(f"""with s as (select u,cat,sum((pv+{wc}*ca+{wf}*fa+{wb}*bu)*power({dec},ago-1)) s from h group by u,cat),
      r as (select u,cat,row_number() over(partition by u order by s desc,cat) k from s)
      select count(*) from tg join r using(u,cat) where k<={K}""").fetchone()[0]
    print('  ',name,(wc,wf,wb,dec),'召回@%d %.2f%%'%(K,100*x/n),round(time.time()-t),flush=True); return x/n
n=prep('2017-12-02'); base=rec(n,0,0,0,1,'仅浏览次数'); g={}
for p in [(5,3,0,.7),(5,3,0,.5),(5,3,-3,.7),(10,5,0,.7),(3,1,0,.7),(1,1,1,.7),(5,3,0,.85)]: g[p]=rec(n,*p,'加权')
b=max(g,key=g.get); print('选中',b); n=prep('2017-12-03'); rec(n,0,0,0,1,'测试 仅浏览次数'); rec(n,*b,'测试 加权')
