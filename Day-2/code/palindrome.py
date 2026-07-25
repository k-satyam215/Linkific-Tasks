# Palindrome String Check

def is_palindrome(s):
    cleaned = s.replace(" ", "").lower()
    return cleaned == cleaned[::-1]

text = input("Enter a string: ")
if is_palindrome(text):
    print(f"'{text}' is a Palindrome.")
else:
    print(f"'{text}' is NOT a Palindrome.")

