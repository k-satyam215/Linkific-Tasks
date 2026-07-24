# Find Largest Number in an Array

def find_largest(arr):
    largest = arr[0]
    for num in arr:
        if num > largest:
            largest = num
    return largest

numbers = [12, 45, 3, 67, 23, 89, 5]
print("Array:", numbers)
print("Largest Number:", find_largest(numbers))
