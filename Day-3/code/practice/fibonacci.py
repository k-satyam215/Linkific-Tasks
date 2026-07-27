# Fibonacci Series

def fibonacci_series(n):
    series = []
    a, b = 0, 1
    for _ in range(n):
        series.append(a)
        a, b = b, a + b
    return series

count = int(input("How many Fibonacci numbers to generate? "))
print(f"Fibonacci Series ({count} terms):", fibonacci_series(count))
