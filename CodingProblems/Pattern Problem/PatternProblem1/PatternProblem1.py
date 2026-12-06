def PatternProblem1(val:int) : 
    result = ""
    for _ in range(val) : 
        for _ in range(val):
            result = result + "*"
        result = result + "\n"
    return result


userInput = int(input("Enter a number between 1 - 10 : \n"));
print(PatternProblem1(userInput))