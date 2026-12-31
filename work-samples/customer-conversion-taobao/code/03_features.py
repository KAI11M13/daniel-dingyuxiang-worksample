# 按截止日生成用户特征与次日购买标签
import duckdb,time
t=time.time(); c=duckdb.connect('data/tb.duckdb'); c.execute("set memory_limit='1300MB'; set threads=4; set temp_directory='data/tmp'; set preserve_insertion_order=false")
def feat(cut):
    for k in range(4): c.execute(("create or replace table f as " if k==0 else "insert into f ")+f"""select u,
     sum((b='pv')::int) pv, sum((b='cart')::int) cart, sum((b='fav')::int) fav, sum((b='buy')::int) buy,
     sum((b='pv' and d=date '{cut}')::int) pv1, sum((b='cart' and d=date '{cut}')::int) cart1, sum((b='fav' and d=date '{cut}')::int) fav1, sum((b='buy' and d=date '{cut}')::int) buy1,
     sum((b='pv' and d>=date '{cut}'-2)::int) pv3, sum((b='cart' and d>=date '{cut}'-2)::int) cart3, sum((b='fav' and d>=date '{cut}'-2)::int) fav3, sum((b='buy' and d>=date '{cut}'-2)::int) buy3,
     count(distinct d) ndays, date '{cut}'-max(d) rec, coalesce(date '{cut}'-max(case when b='buy' then d end),9) rbuy, coalesce(date '{cut}'-max(case when b='cart' then d end),9) rcart,
     count(distinct i) items, count(distinct cat) cats, count(distinct case when b='buy' then d end) bdays, sum((h>=18)::int) eve
     from (select * from e where u%4={k} and d between date '{cut}'-5 and date '{cut}') group by u""")
    c.execute(f"create or replace table oc as select u,sum((ca is not null and (bu is null or bu>date '{cut}'))::int) opencart from ui where ca between date '{cut}'-5 and date '{cut}' group by u")
    c.execute(f"copy (select f.*,coalesce(opencart,0) opencart,(y.u is not null)::int y from f left join oc using(u) left join (select distinct u from e where b='buy' and d=date '{cut}'+1) y using(u)) to 'data/f_{cut}.parquet' (format parquet)")
for cut in ('2017-11-30','2017-12-01','2017-12-02'): feat(cut); print(cut,round(time.time()-t),flush=True)

for cut in ('2017-11-30','2017-12-01','2017-12-02'): print(cut,c.execute(f"select count(*),count(distinct u),avg(y),max(rec),max(ndays) from read_parquet('data/f_{cut}.parquet')").fetchall())
