
# Question 44: Reverse an Integer
#
# Take an integer as input.
# Reverse its digits using a loop.
# Preserve the sign if the input is negative.
#
# Example:
# Input: 1234
# Output: 4321
#
# Input: -560
# Output: -65
#
# Input: 1200
# Output: 21

n = int(input("Enter an integer: "))

# Write your logic below
rev = 0
for i in range(len(str(n))) :
    ld = n % 10
    rev = rev * 10 + ld
    n = n // 10
print(rev)