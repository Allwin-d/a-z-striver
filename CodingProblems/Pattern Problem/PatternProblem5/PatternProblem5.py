def PatternProblem5 (val:int):
    result = ""
    for x in range(val,0,-1):
        for _ in range(x):
            result = result + "*"
        result = result + "\n"
    return result;




user_input = int(input("Enter a Number: \n"))
print(PatternProblem5(user_input))