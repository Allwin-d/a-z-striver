def PatternProblem6 (val:int):
    result = ""
    for x in range(val,0,-1):
        for j in range(x):
            result = result + str(j+1)
        result = result + "\n"
    return result

input_value = int(input("Enter a Number : \n"))
print(PatternProblem6(input_value))