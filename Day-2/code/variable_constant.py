# Difference between Variable and Constant

# Variable: a name that refers to a value which CAN change during program execution
age = 21
print("Variable 'age':", age)
age = 22  # value changed
print("Variable 'age' after update:", age)

# Constant: a name whose value is NOT supposed to change during execution.
# Python has no built-in constant keyword, so by convention constants are
# written in ALL_CAPS to signal "do not modify this".
PI = 3.14159
GST_RATE = 0.18

print("\nConstant 'PI':", PI)
print("Constant 'GST_RATE':", GST_RATE)

print("""
Difference:
1. Variable's value can change during program execution; a constant's value
   is meant to stay fixed once assigned.
2. Variables are written in lowercase/snake_case (age, total_price);
   constants are written in UPPER_CASE by convention (PI, MAX_LIMIT).
3. Python does not enforce constants at the language level (unlike 'final'
   in Java or 'const' in JavaScript) — it relies on developer discipline
   and naming convention.
""")
