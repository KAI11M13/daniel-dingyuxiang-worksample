# 天池 UserBehavior 全量：去重、限定 2017-11-25 至 12-03（北京时间），写成 parquet
import duckdb,time,os
t=time.time(); os.makedirs('data/tmp',exist_ok=True)
c=duckdb.connect(); c.execute("set memory_limit='1300MB'; set threads=4; set temp_directory='data/tmp'; set preserve_insertion_order=false")
c.execute("""copy (select u,i,cat,b,ts, cast(to_timestamp(ts) at time zone 'Asia/Shanghai' as date) d, hour(to_timestamp(ts) at time zone 'Asia/Shanghai') h
 from read_csv('UserBehavior.csv',header=false,columns={'u':'INT','i':'INT','cat':'INT','b':'VARCHAR','ts':'BIGINT'}))
 to 'data/raw.parquet' (format parquet, compression zstd)""")
print('raw',round(time.time()-t)); r="read_parquet('data/raw.parquet')"
print(c.execute(f"select count(*),count(distinct u),min(d),max(d),sum((d between '2017-11-25' and '2017-12-03')::int) from {r}").fetchall(),round(time.time()-t))
