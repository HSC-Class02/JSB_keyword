from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def load_csv(name: str) -> pd.DataFrame:
    path = DATA / name
    return pd.read_csv(path) if path.exists() else pd.DataFrame()

def summarize() -> dict:
    incidence = load_csv("incidence.csv")
    survival = load_csv("survival.csv")
    mortality = load_csv("mortality.csv")
    return {
        "incidence_rows": len(incidence),
        "survival_rows": len(survival),
        "mortality_rows": len(mortality),
        "latest_incidence_year": int(incidence["year"].max()) if not incidence.empty else None,
        "latest_mortality_year": int(mortality["year"].max()) if not mortality.empty else None,
    }

if __name__ == "__main__":
    print(summarize())
