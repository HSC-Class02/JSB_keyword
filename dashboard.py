from pathlib import Path
import pandas as pd
import streamlit as st
import plotly.express as px

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"

st.set_page_config(page_title="대장암 통계 대시보드", page_icon="📊", layout="wide")
st.title("대한민국 대장암 통계 대시보드")
st.caption("발생률 · 5년 상대생존율 · 사망률 | 공식 공개 통계 기반")

@st.cache_data
def load(name):
    path = DATA / name
    return pd.read_csv(path) if path.exists() else pd.DataFrame()

inc = load("incidence.csv")
surv = load("survival.csv")
mort = load("mortality.csv")

tabs = st.tabs(["발생", "생존", "사망", "데이터 안내"])
with tabs[0]:
    st.subheader("대장암 발생 추이")
    if not inc.empty and "year" in inc and "cases" in inc:
        c1, c2 = st.columns(2)
        c1.metric("최신 기준연도", int(inc["year"].max()))
        c2.metric("누적 데이터 행", len(inc))
        if inc["cases"].notna().any():
            st.plotly_chart(px.line(inc.dropna(subset=["cases"]), x="year", y="cases", markers=True, title="연도별 신규 발생자 수"), use_container_width=True)
        if "age_standardized_rate" in inc and inc["age_standardized_rate"].notna().any():
            st.plotly_chart(px.line(inc.dropna(subset=["age_standardized_rate"]), x="year", y="age_standardized_rate", markers=True, title="연령표준화발생률"), use_container_width=True)
        st.dataframe(inc, use_container_width=True)
    else:
        st.info("아직 발생 통계 데이터가 없습니다. 공식 원자료를 확인한 뒤 data/incidence.csv에 입력하세요.")
with tabs[1]:
    st.subheader("5년 상대생존율")
    if not surv.empty and "survival_5y" in surv:
        fig = px.bar(surv, x="stage" if "stage" in surv else "period_end", y="survival_5y", color="sex" if "sex" in surv else None, title="5년 상대생존율")
        st.plotly_chart(fig, use_container_width=True)
        st.dataframe(surv, use_container_width=True)
    else:
        st.info("아직 생존율 데이터가 없습니다. 기간과 병기 정의를 확인해 data/survival.csv에 입력하세요.")
with tabs[2]:
    st.subheader("대장암 사망 추이")
    if not mort.empty and "year" in mort:
        if "deaths" in mort and mort["deaths"].notna().any():
            st.plotly_chart(px.line(mort.dropna(subset=["deaths"]), x="year", y="deaths", markers=True, title="연도별 사망자 수"), use_container_width=True)
        if "crude_mortality_rate" in mort and mort["crude_mortality_rate"].notna().any():
            st.plotly_chart(px.line(mort.dropna(subset=["crude_mortality_rate"]), x="year", y="crude_mortality_rate", markers=True, title="조사망률"), use_container_width=True)
        st.dataframe(mort, use_container_width=True)
    else:
        st.info("아직 사망 통계 데이터가 없습니다. data/mortality.csv에 공식 통계를 입력하세요.")
with tabs[3]:
    st.markdown("""
    **공식 통계 출처**
    - [국가암정보센터](https://www.cancer.go.kr/)
    - [국립암센터](https://www.ncc.re.kr/)
    - [국가통계포털(KOSIS)](https://kosis.kr/)
    - [통계청](https://kostat.go.kr/)

    발생·생존·사망 통계는 발표 시점과 기준연도가 다를 수 있습니다.
    조발생률과 연령표준화발생률을 혼용하지 말고, 생존율은 진단 기간과 병기 분류를 함께 표시하세요.
    """)
