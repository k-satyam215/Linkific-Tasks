# Difference between List and Tuple

my_list = [1, 2, 3]
my_tuple = (1, 2, 3)

print("List:", my_list)
print("Tuple:", my_tuple)

print("\nDifference:")
print("1. List is mutable (changeable), Tuple is immutable (cannot be changed).")
print("2. List uses square brackets [], Tuple uses round brackets ().")
print("3. List has more built-in methods, Tuple is faster and uses less memory.")

# Example of mutability
my_list.append(4)
print("\nUpdated List:", my_list)

try:
    my_tuple.append(4)
except AttributeError as e:
    print("Tuple Error:", e)
