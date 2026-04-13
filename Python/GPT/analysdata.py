# =========================
# Pure Python Data Analysis Engine
# =========================

# -------- CSV READER --------

def read_csv(filepath):
    with open(filepath, "r") as file:
        lines = file.readlines()

    headers = lines[0].strip().split(",")
    data = []

    for line in lines[1:]:
        values = line.strip().split(",")
        row = {}

        for i in range(len(headers)):
            value = values[i].strip()

            if value == "":
                row[headers[i]] = None
            else:
                # try converting to int or float
                if value.isdigit():
                    row[headers[i]] = int(value)
                else:
                    try:
                        row[headers[i]] = float(value)
                    except ValueError:
                        row[headers[i]] = value

        data.append(row)

    return data


# -------- BASIC STATS --------
def mean(values):
    total = 0
    count = 0
    for v in values:
        if v is not None:
            total += v
            count += 1
    return total / count if count > 0 else None


def median(values):
    clean = [v for v in values if v is not None]
    clean.sort()

    n = len(clean)
    if n == 0:
        return None
    
# 0 1 2 3 4 5 6 7 8 9
    mid = n // 2
    if n % 2 == 0:
       return (clean[mid - 1] + clean[mid]) / 2
    #    return mid
    else:
        return mid


def mode(values):
    freq = {}
    for v in values:
        if v is not None:
            freq[v] = freq.get(v, 0) + 1

    max_count = 0
    mode_value = None

    for k, v in freq.items():
        if v > max_count:
            max_count = v
            mode_value = k

    return mode_value


def min_max(values):
    clean = [v for v in values if v is not None]
    if not clean:
        return None, None

    min_val = clean[0]
    max_val = clean[0]

    for v in clean:
        if v < min_val:
            min_val = v
        if v > max_val:
            max_val = v

    return min_val, max_val


# -------- FREQUENCY TABLE --------
def frequency(values):
    freq = {}
    for v in values:
        if v is not None:
            freq[v] = freq.get(v, 0) + 1
    return freq


# -------- CORRELATION (PEARSON) --------
def correlation(x, y):
    clean_x = []
    clean_y = []

    for i in range(len(x)):
        if x[i] is not None and y[i] is not None:
            clean_x.append(x[i])
            clean_y.append(y[i])

    n = len(clean_x)
    if n == 0:
        return None

    mean_x = mean(clean_x)
    mean_y = mean(clean_y)

    numerator = 0
    denom_x = 0
    denom_y = 0

    for i in range(n):
        dx = clean_x[i] - mean_x
        dy = clean_y[i] - mean_y

        numerator += dx * dy
        denom_x += dx ** 2
        denom_y += dy ** 2

    if denom_x == 0 or denom_y == 0:
        return None

    return numerator / ((denom_x ** 0.5) * (denom_y ** 0.5))


# -------- INSIGHT ENGINE --------
def analyze(data):
    ages = [row["age"] for row in data]
    salaries = [row["salary"] for row in data]
    departments = [row["department"] for row in data]

    avg_salary = mean(salaries)
    min_salary, max_salary = min_max(salaries)
    salary_median = median(salaries)

    dept_freq = frequency(departments)
    age_salary_corr = correlation(ages, salaries)

    print("📊 DATA INSIGHTS")
    print("----------------------------")
    print(f"Average Salary: {avg_salary}")
    print(f"Median Salary: {salary_median}")
    print(f"Min Salary: {min_salary}")
    print(f"Max Salary: {max_salary}")
    print()

    print("Department Distribution:")
    for dept, count in dept_freq.items():
        print(f"  {dept}: {count}")

    print()
    print(f"Age vs Salary Correlation: {age_salary_corr}")

    if age_salary_corr is not None:
        if age_salary_corr > 0.5:
            print("📈 Strong positive relationship between age and salary.")
        elif age_salary_corr > 0.2:
            print("📈 Weak positive relationship between age and salary.")
        else:
            print("📉 Little to no relationship between age and salary.")


# -------- MAIN --------
def main():
    
    filepath = "data.csv"
    data = read_csv(filepath)
    analyze(data)


if __name__ == "__main__":
    main()