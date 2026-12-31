import duckdb,time
t=time.time(); c=duckdb.connect('data/tb.duckdb'); c.execute("set memory_limit='1300MB'; set threads=4; set temp_directory='data/tmp'; set preserve_insertion_order=false")
q=lambda s:c.execute(s).fetchall()
def P(n,s): print(n,q(s),round(time.time()-t),flush=True)
R="read_parquet('data/raw.parquet')"
# 分用户段去重，控制内存
P('抽样 40% 用户 原始行数,人数',f"select count(*),count(distinct u) from {R} where u%5<2")
c.execute("create or replace table e(u int,i int,cat int,b varchar,d date,h tinyint)")
for k in range(8): c.execute(f"insert into e select u,i,cat,b,d,h from (select distinct u,i,cat,b,ts,d,h from {R} where d between '2017-11-25' and '2017-12-03' and u%8={k} and u%5<2)")
P('清洗后 行/人/品/类',"select count(*),count(distinct u),count(distinct i),count(distinct cat) from e")
P('行为',"select b,count(*),count(distinct u) from e group by b order by 2 desc")
P('逐日',"select d,count(distinct u),sum((b='buy')::int),count(distinct case when b='buy' then u end) from e group by d order by d")
# 用户x商品：11-25 至 11-27 首次浏览，6 天内是否购买（按之后动作分组）
c.execute("""create or replace table ui as select u,i,any_value(cat) cat,min(case when b='pv' then d end) pv,min(case when b='cart' then d end) ca,min(case when b='fav' then d end) fa,min(case when b='buy' then d end) bu from e group by u,i""")
P('路径转化 组/对数/购买',"""select case when ca is not null and ca<=pv+1 and fa is not null and fa<=pv+1 then '加购且收藏' when ca<=pv+1 then '仅加购' when fa<=pv+1 then '仅收藏' else '仅浏览' end g,count(*),sum((bu is not null and bu between pv and pv+6)::int),sum((bu is not null and bu between pv+2 and pv+6)::int) from ui where pv between '2017-11-25' and '2017-11-27' and (bu is null or bu>=pv) group by g order by 2 desc""")
P('加购到购买天数(11-25至27加购)',"select bu-ca x,count(*) from ui where ca between '2017-11-25' and '2017-11-27' and (bu is null or bu>=ca) group by x order by x nulls last")
P('复购 购买天数>=2',"select count(*),sum((k>=2)::int),sum(n) from (select u,count(distinct d) k,count(*) n from e where b='buy' group by u)")
