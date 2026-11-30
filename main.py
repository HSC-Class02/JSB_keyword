from analysis.cancer_analysis import summarize

if __name__ == "__main__":
    print("대장암 통계 데이터 현황")
    for key, value in summarize().items():
        print(f"- {key}: {value}")
