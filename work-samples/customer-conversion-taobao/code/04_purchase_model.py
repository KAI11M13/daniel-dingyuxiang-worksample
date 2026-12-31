# 训练：截至 11-30 的行为预测 12-01；验证选参：12-01 -> 12-02；测试只跑一次：12-02 -> 12-03
import duckdb,numpy as np,lightgbm as lgb,json,sys
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import roc_auc_score,average_precision_score
def L(d):
    r=duckdb.sql(f"select * from read_parquet('data/f_{d}.parquet') order by u"); n=r.columns; a=r.fetchnumpy(); return np.column_stack([np.ma.filled(a[k],0) for k in n[1:-1]]).astype('f4'),np.asarray(a['y']),n[1:-1]
Xt,yt,N=L('2017-11-30'); Xv,yv,_=L('2017-12-01'); ix={k:i for i,k in enumerate(N)}
def cap(y,s,p=.1): k=int(len(y)*p); o=np.argsort(-s,kind='stable')[:k]; return y[o].sum()/y.sum(),y[o].mean()/y.mean()
def rep(n,y,s): print(f"{n}: AUC {roc_auc_score(y,s):.4f} AP {average_precision_score(y,s):.4f} 前10%覆盖购买者 {cap(y,s)[0]:.1%} 提升 {cap(y,s)[1]:.2f}倍",flush=True)
rng=np.random.default_rng(0)
rules={'近3日加购数':lambda X:X[:,ix['cart3']],'未购加购数':lambda X:X[:,ix['opencart']],'近3日购买数':lambda X:X[:,ix['buy3']],'近3日浏览数':lambda X:X[:,ix['pv3']]}
J=lambda s:s+rng.random(len(s))*1e-3
print('训练',Xt.shape,yt.mean(),'验证',yv.mean())
for k,f in rules.items(): rep('验证 规则 '+k,yv,J(f(Xv)))
S=StandardScaler().fit(np.log1p(Xt)); lr=LogisticRegression(max_iter=300).fit(S.transform(np.log1p(Xt)),yt); rep('验证 逻辑回归',yv,lr.predict_proba(S.transform(np.log1p(Xv)))[:,1])
best=None
for nl,mc in ((15,500),(31,500),(63,1000)):
    m=lgb.train(dict(objective='binary',learning_rate=.05,num_leaves=nl,min_child_samples=mc,feature_fraction=.8,bagging_fraction=.8,bagging_freq=1,verbose=-1,num_threads=4,seed=1),lgb.Dataset(Xt,yt),600,valid_sets=[lgb.Dataset(Xv,yv)],callbacks=[lgb.early_stopping(40,verbose=False)])
    s=m.predict(Xv); a=average_precision_score(yv,s); print(nl,mc,m.best_iteration,end=' '); rep('验证 LightGBM',yv,s)
    if not best or a>best[0]: best=(a,m,nl)
if len(sys.argv)>1:
    X,y,_=L('2017-12-02'); print('测试',X.shape,y.mean(),int(y.sum()))
    for k,f in rules.items(): rep('测试 规则 '+k,y,J(f(X)))
    a=lr.predict_proba(S.transform(np.log1p(X)))[:,1]; rep('测试 逻辑回归',y,a); s=best[1].predict(X); rep('测试 LightGBM',y,s)
    print('概率均值',s.mean(),'实际',y.mean())
    r=J(rules['近3日加购数'](X)); r2=J(rules['近3日购买数'](X)); D=[]
    for _ in range(100):
        i=rng.integers(0,len(y),len(y)); D.append([cap(y[i],s[i])[0]-max(cap(y[i],r[i])[0],cap(y[i],r2[i])[0]),cap(y[i],s[i])[0]-cap(y[i],a[i])[0]])
    print('覆盖率差 95%区间 对最佳规则/对逻辑回归',np.percentile(D,[2.5,97.5],axis=0).round(4).tolist())
    g=best[1].feature_importance('gain'); print([(N[i],round(g[i]/g.sum(),3)) for i in np.argsort(-g)[:8]])
