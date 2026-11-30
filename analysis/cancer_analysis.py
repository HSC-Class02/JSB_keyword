from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def load_csv(name: str) -> pd.DataFrame:
    path = DATA / name
    return pd.read_csv(path) if path.exists() else pd.DataFrame()

def latest_year_with_value(df: pd.DataFrame, year_col: str, value_col: str):
    if df.empty or year_col not in df or value_col not in df:
        return None
    valid = df.dropna(subset=[value_col])
    return int(valid[year_col].max()) if not valid.empty else None

def summarize() -> dict:
    incidence = load_csv("incidence.csv")
    survival = load_csv("survival.csv")
    stage_survival = load_csv("stage_survival.csv")
    mortality = load_csv("mortality.csv")
    return {
        "incidence_rows": len(incidence),
        "survival_rows": len(survival),
        "stage_survival_rows": len(stage_survival),
        "mortality_rows": len(mortality),
        "latest_published_incidence_year": latest_year_with_value(incidence, "year", "cases"),
        "latest_published_mortality_year": latest_year_with_value(mortality, "year", "deaths"),
    }

if __name__ == "__main__":
    print(summarize())
