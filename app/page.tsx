"use client";

import { useMemo, useState } from "react";

type Tab = "overview" | "incidence" | "survival" | "mortality" | "sources";

const incidence = [
  { year: 2021, cases: 33225, crude: 64.7, age: 62.8, status: "공표" },
  { year: 2022, cases: 33205, crude: 64.8, age: 61.2, status: "공표" },
  { year: 2023, cases: 32610, crude: 63.8, age: 58.7, status: "공표" },
  { year: 2024, cases: null, crude: null, age: null, status: "미공표" },
  { year: 2025, cases: null, crude: null, age: null, status: "미공표" },
  { year: 2026, cases: null, crude: null, age: null, status: "미공표" }
];
const survival = [
  { period: "2016–2020", value: 74.4, sex: "남녀전체" },
  { period: "2019–2023", value: 75.6, sex: "남녀전체" },
  { period: "2019–2023", value: 76.7, sex: "남" },
  { period: "2019–2023", value: 73.9, sex: "여" }
];
const stages = [
  { stage: "국한", en: "Localized", value: 94.9 },
  { stage: "국소", en: "Regional", value: 82.4 },
  { stage: "원격", en: "Distant", value: 20.4 },
  { stage: "모름", en: "Unknown", value: 59.9 }
];
const mortality = [
  { year: 2021, deaths: 8984, rate: 17.5, type: "조사망률" },
  { year: 2022, deaths: 9164, rate: 17.9, type: "조사망률" },
  { year: 2023, deaths: 9254, rate: 15.9, type: "연령표준화 사망률" },
  { year: 2024, deaths: 9683, rate: 19.0, type: "조사망률" },
  { year: 2025, deaths: 9752, rate: 19.1, type: "조사망률" }
];
const fmt = (n: number) => n.toLocaleString("ko-KR");
const nav: { id: Tab; label: string }[] = [
  { id: "overview", label: "전체 요약" },
  { id: "incidence", label: "발생 통계" },
  { id: "survival", label: "생존 통계" },
  { id: "mortality", label: "사망 통계" },
  { id: "sources", label: "자료와 해석" }
];

function BarChart({ rows, valueKey, max, suffix = "", color = "blue" }: { rows: { label: string; value: number }[]; valueKey?: string; max: number; suffix?: string; color?: string }) {
  return <div className="bar-chart">{rows.map((r) => <div className="bar-row" key={r.label}><div className="bar-label">{r.label}</div><div className="bar-track"><div className={`bar-fill ${color}`} style={{ width: `${Math.max(2, r.value / max * 100)}%` }} /></div><strong>{r.value.toFixed(1)}{suffix}</strong></div>)}</div>;
}

function StatCard({ label, value, note, accent }: { label: string; value: string; note: string; accent?: string }) {
  return <div className="stat-card"><span className="stat-label">{label}</span><strong className={accent || ""}>{value}</strong><small>{note}</small></div>;
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const [yearFilter, setYearFilter] = useState("all");
  const availableIncidence = useMemo(() => incidence.filter(x => yearFilter === "all" || String(x.year) === yearFilter), [yearFilter]);
  return <main className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">C</span><span>COLON<span className="brand-light">STAT</span></span></a><span className="updated">DATA UPDATE · 2026.11.30</span></header>
    <section className="hero">
      <div className="eyebrow"><span className="dot" /> NATIONAL CANCER STATISTICS</div>
      <h1>대한민국 대장암<br/><em>통계 대시보드</em></h1>
      <p className="hero-copy">공식 공개자료로 살펴보는 대장암 발생, 생존 및 사망 통계</p>
      <div className="hero-foot"><span>자료 기준일 2026년 11월 30일</span><span>국가암정보센터 · 중앙암등록본부 · 통계청</span></div>
    </section>
    <nav className="tabs" aria-label="대시보드 메뉴">{nav.map(n => <button key={n.id} onClick={() => setTab(n.id)} className={tab === n.id ? "active" : ""}>{n.label}</button>)}</nav>
    {tab === "overview" && <>
      <div className="section-head"><div><span className="kicker">AT A GLANCE</span><h2>핵심 지표 한눈에 보기</h2></div><span className="pill">최신 공표 자료 기준</span></div>
      <div className="stats-grid">
        <StatCard label="2023년 신규 발생자" value="32,610명" note="국가암등록통계" />
        <StatCard label="연령표준화발생률" value="58.7" note="인구 10만 명당 · 2023년" />
        <StatCard label="5년 상대생존율" value="75.6%" note="2019–2023년 진단자" accent="teal" />
        <StatCard label="2025년 사망자" value="9,752명" note="대장암 사망 통계" />
      </div>
      <div className="content-grid">
        <article className="panel"><div className="panel-title"><div><span className="kicker">INCIDENCE</span><h3>신규 발생자 수</h3></div><span className="unit">명</span></div><div className="simple-bars">{incidence.filter(x=>x.cases).map(x=><div className="simple-bar-item" key={x.year}><strong>{fmt(x.cases!)}</strong><div className="simple-bar-track"><div style={{height:`${x.cases!/35000*100}%`}} /></div><span>{x.year}</span></div>)}</div><p className="chart-note">2021–2023년 공표자료 · 2024–2026년 발생 통계 미공표</p></article>
        <article className="panel"><div className="panel-title"><div><span className="kicker">SURVIVAL</span><h3>병기별 5년 상대생존율</h3></div><span className="unit">%</span></div><BarChart rows={stages.map(x=>({label:x.stage,value:x.value}))} max={100} suffix="%" color="teal" /><p className="chart-note">2019–2023년 진단자 기준 · 요약병기</p></article>
      </div>
      <div className="notice"><span className="notice-icon">i</span><div><strong>통계 해석 시 유의사항</strong><p>발생·생존·사망 통계는 기준연도와 산출방식이 서로 다릅니다. 특히 2023년 연령표준화 사망률은 2021·2022·2024·2025년 조사망률과 직접 비교할 수 없습니다.</p></div></div>
    </>}
    {tab === "incidence" && <><div className="section-head"><div><span className="kicker">INCIDENCE DATA</span><h2>대장암 발생 통계</h2><p className="subhead">연도별 신규 발생자 수와 발생률</p></div><select value={yearFilter} onChange={e=>setYearFilter(e.target.value)}><option value="all">전체 연도</option>{incidence.map(x=><option key={x.year} value={x.year}>{x.year}년</option>)}</select></div>
      <div className="panel"><div className="panel-title"><h3>연도별 신규 발생자 수</h3><span className="unit">명</span></div><div className="table-wrap"><table><thead><tr><th>발생연도</th><th>신규 발생자 수</th><th>조발생률</th><th>연령표준화발생률</th><th>자료 상태</th></tr></thead><tbody>{availableIncidence.map(x=><tr key={x.year}><td>{x.year}</td><td>{x.cases===null?"—":fmt(x.cases)}</td><td>{x.crude??"—"}</td><td>{x.age??"—"}</td><td><span className={x.status==="공표"?"status-ok":"status-pending"}>{x.status}</span></td></tr>)}</tbody></table></div><p className="chart-note">발생률 단위: 인구 10만 명당 명. 미공표 값은 추정하거나 보간하지 않았습니다.</p></div>
      <div className="panel"><div className="panel-title"><h3>연령표준화발생률 추이</h3><span className="unit">명 / 10만 명</span></div><BarChart rows={incidence.filter(x=>x.age!==null).map(x=>({label:String(x.year),value:x.age!}))} max={70} suffix="" /><p className="chart-note">2021·2022년은 2023년 국가암등록통계 연례보고서의 최신 수정계열입니다.</p></div>
    </>}
    {tab === "survival" && <><div className="section-head"><div><span className="kicker">SURVIVAL DATA</span><h2>대장암 생존 통계</h2><p className="subhead">진단기간 코호트별 5년 상대생존율</p></div></div>
      <div className="stats-grid two"><StatCard label="2016–2020년 진단자" value="74.4%" note="5년 상대생존율" /><StatCard label="2019–2023년 진단자" value="75.6%" note="5년 상대생존율" accent="teal" /></div>
      <div className="content-grid"><article className="panel"><div className="panel-title"><h3>성별 5년 상대생존율</h3><span className="unit">%</span></div><BarChart rows={survival.filter(x=>x.period==="2019–2023" && x.sex!=="남녀전체").map(x=>({label:x.sex,value:x.value}))} max={100} suffix="%" color="teal" /></article><article className="panel"><div className="panel-title"><h3>요약병기별 5년 상대생존율</h3><span className="unit">%</span></div><BarChart rows={stages.map(x=>({label:x.stage,value:x.value}))} max={100} suffix="%" color="blue" /></article></div>
      <div className="panel"><h3>생존율 자료</h3><div className="table-wrap"><table><thead><tr><th>진단기간</th><th>성별</th><th>5년 상대생존율</th></tr></thead><tbody>{survival.map((x,i)=><tr key={i}><td>{x.period}</td><td>{x.sex}</td><td>{x.value.toFixed(1)}%</td></tr>)}</tbody></table></div><p className="chart-note">5년 상대생존율은 단일 연도의 생존확률이 아니라 해당 진단기간 코호트의 생존 결과입니다.</p></div>
    </>}
    {tab === "mortality" && <><div className="section-head"><div><span className="kicker">MORTALITY DATA</span><h2>대장암 사망 통계</h2><p className="subhead">연도별 사망자 수 및 사망률</p></div></div>
      <div className="stats-grid two"><StatCard label="2025년 사망자 수" value="9,752명" note="공개자료 기준" /><StatCard label="2025년 조사망률" value="19.1" note="인구 10만 명당 명" accent="teal" /></div>
      <div className="panel"><div className="panel-title"><h3>연도별 사망자 수</h3><span className="unit">명</span></div><div className="simple-bars">{mortality.map(x=><div className="simple-bar-item" key={x.year}><strong>{fmt(x.deaths)}</strong><div className="simple-bar-track"><div className="mort-bar" style={{height:`${x.deaths/10500*100}%`}} /></div><span>{x.year}</span></div>)}</div><div className="table-wrap"><table><thead><tr><th>연도</th><th>사망자 수</th><th>사망률</th><th>산출 방식</th></tr></thead><tbody>{mortality.map(x=><tr key={x.year}><td>{x.year}</td><td>{fmt(x.deaths)}</td><td>{x.rate.toFixed(1)}</td><td>{x.type}</td></tr>)}</tbody></table></div><p className="chart-note">사망률 단위: 인구 10만 명당 명. 2023년은 2020년 표준인구를 적용한 연령표준화 사망률이며, 나머지는 조사망률입니다.</p></div>
    </>}
    {tab === "sources" && <><div className="section-head"><div><span className="kicker">METHODOLOGY & SOURCES</span><h2>자료 범위와 해석</h2><p className="subhead">지표를 올바르게 읽기 위한 기준과 공식 출처</p></div></div>
      <div className="panel prose"><h3>자료 범위</h3><ul><li>발생: 2023년 국가암등록통계가 최신 공개자료이며, 발생 기준연도는 2023년까지입니다.</li><li>생존: 2016–2020년 및 2019–2023년 진단기간 코호트와 최신 병기별 생존율을 수록했습니다.</li><li>사망: 국가암정보센터, 국립암센터 및 통계청의 공개자료를 사용했습니다.</li></ul><h3>지표 해석</h3><ul><li><b>조발생률</b>: 실제 인구구조를 반영한 인구 10만 명당 신규 발생자 수</li><li><b>연령표준화발생률</b>: 표준인구의 연령구조를 적용한 발생률</li><li><b>5년 상대생존율</b>: 일반 인구의 기대생존율과 비교한 생존 지표</li><li><b>연령표준화 사망률과 조사망률</b>: 산출 방식이 다르므로 구분해야 합니다.</li></ul><h3>공식 출처</h3><div className="source-links"><a href="https://www.cancer.go.kr/" target="_blank" rel="noreferrer">국가암정보센터 ↗</a><a href="https://www.ncc.re.kr/" target="_blank" rel="noreferrer">국립암센터 ↗</a><a href="https://kosis.kr/" target="_blank" rel="noreferrer">국가통계포털(KOSIS) ↗</a></div></div>
      <div className="notice"><span className="notice-icon">!</span><div><strong>교육 및 정보 제공 목적</strong><p>본 대시보드는 공개 통계를 시각화한 자료이며, 개인의 진단이나 예후를 판단하기 위한 의료 도구가 아닙니다.</p></div></div>
    </>}
    <footer><div className="footer-brand">COLON<span>STAT</span></div><p>대한민국 대장암 통계 대시보드 · 공개 통계 기반 정보 제공</p><small>DATA AS OF 2026.11.30 · HSC-Class02 / JSB_keyword</small></footer>
  </main>;
}