# Count Vowels in a String

def count_vowels(s):
    vowels = "aeiouAEIOU"
    count = 0
    for ch in s:
        if ch in vowels:
            count += 1
    return count

text = input("Enter a string: ")
print(f"Number of vowels in '{text}':", count_vowels(text))
