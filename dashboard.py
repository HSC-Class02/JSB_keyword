from pathlib import Path
import pandas as pd
import streamlit as st
import plotly.express as px

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"

st.set_page_config(page_title="대장암 통계 대시보드", page_icon="📊", layout="wide")
st.title("대한민국 대장암 통계 대시보드")
st.caption("국가암정보센터·중앙암등록본부 중심 | 자료 기준일 2026-11-30")

@st.cache_data
def load(name):
    path = DATA / name
    return pd.read_csv(path) if path.exists() else pd.DataFrame()

inc = load("incidence.csv")
surv = load("survival.csv")
stage = load("stage_survival.csv")
mort = load("mortality.csv")

tabs = st.tabs(["발생 통계", "생존 통계", "사망 통계", "자료 범위와 해석"])

with tabs[0]:
    st.subheader("연도별 신규 대장암 발생")
    if not inc.empty:
        valid = inc.dropna(subset=["cases"]).copy()
        if not valid.empty:
            latest = valid.sort_values("year").iloc[-1]
            a, b, c = st.columns(3)
            a.metric("최신 발생연도", int(latest["year"]))
            b.metric("신규 발생자 수", f'{int(latest["cases"]):,}명')
            c.metric("연령표준화발생률", f'{latest["age_standardized_rate"]:.1f}')
            st.plotly_chart(px.bar(valid, x="year", y="cases", text="cases", title="대장암 신규 발생자 수"), use_container_width=True)
            st.plotly_chart(px.line(valid, x="year", y="age_standardized_rate", markers=True, title="연령표준화발생률 (명/10만 명)"), use_container_width=True)
        st.markdown("**2021–2026년 자료 수록 현황**")
        st.dataframe(inc, use_container_width=True)
        st.caption("2024–2026년 발생 수치는 기준일 현재 최신 국가암등록통계에서 미공표이므로 빈칸으로 표시합니다.")
    else:
        st.info("발생 자료가 없습니다.")

with tabs[1]:
    st.subheader("5년 상대생존율")
    if not surv.empty:
        plot = surv[surv["sex"] == "남녀전체"].copy()
        if not plot.empty:
            plot["기간"] = plot["period_start"].astype(int).astype(str) + "–" + plot["period_end"].astype(int).astype(str)
            st.plotly_chart(px.bar(plot, x="기간", y="survival_5y", text="survival_5y", title="진단기간별 5년 상대생존율 (%)"), use_container_width=True)
        st.markdown("**성별·기간별 생존율 원자료**")
        st.dataframe(surv, use_container_width=True)
    if not stage.empty:
        st.subheader("2019–2023년 요약병기별 생존율")
        st.plotly_chart(px.bar(stage, x="stage", y="survival_5y", text="survival_5y", title="요약병기별 5년 상대생존율 (%)"), use_container_width=True)
        st.dataframe(stage, use_container_width=True)
    st.caption("생존율은 단일 연도 값이 아니라 해당 진단기간 코호트의 5년 상대생존율입니다.")

with tabs[2]:
    st.subheader("대장암 사망 통계")
    if not mort.empty:
        valid = mort.dropna(subset=["deaths"]).copy()
        if not valid.empty:
            st.plotly_chart(px.bar(valid, x="year", y="deaths", text="deaths", title="대장암 사망자 수"), use_container_width=True)
        st.dataframe(mort, use_container_width=True)
        st.warning("2021·2022·2024·2025년은 조사망률, 2023년은 연령표준화 사망률입니다. 사망률 산출방식이 달라 동일 시계열로 직접 비교할 수 없습니다.")
    else:
        st.info("사망 자료가 없습니다.")

with tabs[3]:
    st.markdown("""
    ### 자료 범위
    - 발생: 2023년 국가암등록통계가 최신 공개자료이며, 발생 기준연도는 2023년까지입니다.
    - 생존: 2016–2020년 및 2019–2023년 진단기간 코호트와 최신 병기별 생존율을 수록했습니다.
    - 사망: 국가암정보센터 및 국립암센터의 공개자료를 사용했습니다.
    
    ### 지표 해석
    - 조발생률: 실제 인구구조를 반영한 인구 10만 명당 발생자 수
    - 연령표준화발생률: 표준인구의 연령구조를 적용한 발생률
    - 5년 상대생존율: 일반 인구의 기대생존율과 비교한 생존 지표
    - 연령표준화 사망률과 조사망률은 구분해야 합니다.
    
    ### 출처
    - [국가암정보센터](https://www.cancer.go.kr/)
    - [국립암센터](https://www.ncc.re.kr/)
    - [국가통계포털](https://kosis.kr/)
    """)
