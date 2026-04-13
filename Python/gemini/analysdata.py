import math

# --- 1. DATA INGESTION ---
def load_csv(file_path):
    data = []
    try:
        with open(file_path, 'r') as f:
            lines = [line.strip() for line in f.readlines() if line.strip()]
            headers = lines[0].split(',')
            for line in lines[1:]:
                values = line.split(',')
                # Handle potential trailing commas or mismatched rows
                row_dict = {headers[i]: values[i] for i in range(len(headers))}
                data.append(row_dict)
        return data
    except Exception as e:
        print(f"Error loading file: {e}")
        return []

# --- 2. ADVANCED CLEANING (Imputation) ---
def clean_data(data, numeric_cols):
    cleaned = []
    for row in data:
        new_row = row.copy()
        for col in numeric_cols:
            val = row.get(col, "").strip()
            # If value is missing, we mark it as 0.0 (Simple Imputation)
            if val == "":
                new_row[col] = 0.0
            else:
                try:
                    new_row[col] = float(val)
                except ValueError:
                    new_row[col] = 0.0
        cleaned.append(new_row)
    return cleaned

# --- 3. MATH & STATS ENGINE ---
def get_stats(numbers):
    if not numbers: return {}
    n = len(numbers)
    mean = sum(numbers) / n
    # Standard Deviation (Needed for Z-Score/Outliers)
    variance = sum((x - mean)**2 for x in numbers) / n
    std_dev = math.sqrt(variance)
    
    return {
        "mean": mean,
        "min": min(numbers),
        "max": max(numbers),
        "std_dev": std_dev
    }

def calculate_correlation(x, y):
    n = len(x)
    mu_x = sum(x) / n
    mu_y = sum(y) / n
    num = sum((x[i] - mu_x) * (y[i] - mu_y) for i in range(n))
    den = math.sqrt(sum((x[i] - mu_x)**2 for i in range(n)) * sum((y[i] - mu_y)**2 for i in range(n)))
    return num / den if den != 0 else 0

# --- 4. EXECUTION & INSIGHTS ---
def run_analysis():
    # Load and Clean
    dataset = load_csv("data.csv")
    num_features = ["age", "salary", "performance_score"]
    clean_set = clean_data(dataset, num_features)

    # Extract Columns
    salaries = [r["salary"] for r in clean_set if r["salary"] > 0]
    ages = [r["age"] for r in clean_set]
    scores = [r["performance_score"] for r in clean_set if r["performance_score"] > 0]
    depts = [r["department"] for r in clean_set]

    # Calculate Stats
    salary_stats = get_stats(salaries)
    
    print("--- 📊 DATA ANALYSIS REPORT ---")
    print(f"Total Records: {len(clean_set)}")
    print(f"Average Salary: ${salary_stats['mean']:,.2f}")
    print(f"Salary Range: ${salary_stats['min']:,} - ${salary_stats['max']:,}")
    
    # Frequency Count (Categorical)
    dept_counts = {}
    for d in depts:
        dept_counts[d] = dept_counts.get(d, 0) + 1
    print(f"Department sizes: {dept_counts}")

    # Correlation (Brain Stretch)
    age_sal_corr = calculate_correlation(ages, [r["salary"] for r in clean_set])
    print(f"Correlation (Age vs Salary): {age_sal_corr:.2f}")

    # Outlier Detection (Z-Score > 1.5 for simplicity)
    print("\n--- 🚩 OUTLIER DETECTION ---")
    mean_sal = salary_stats['mean']
    std_sal = salary_stats['std_dev']
    for r in clean_set:
        if r["salary"] > 0:
            z_score = (r["salary"] - mean_sal) / std_sal
            if abs(z_score) > 1.5:
                print(f"High Deviation Alert: {r['name']} (Salary: ${r['salary']})")

if __name__ == "__main__":
    run_analysis()