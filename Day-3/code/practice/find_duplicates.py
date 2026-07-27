# Find Duplicate Elements in an Array

def find_duplicates(arr):
    seen = set()
    duplicates = set()
    for num in arr:
        if num in seen:
            duplicates.add(num)
        else:
            seen.add(num)
    return list(duplicates)

numbers = [4, 8, 2, 8, 5, 4, 9, 2, 1]
print("Array:", numbers)
print("Duplicate Elements:", find_duplicates(numbers))
