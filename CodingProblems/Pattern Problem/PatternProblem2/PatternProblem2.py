def PatternProblem2(val:int) :
    result = ""
    for i in range(val):
        for _ in range(i+1):
            result = result + "*"
        result = result + "\n"
    return result;

inputValue = int(input("Enter a value between 1 and 10 : "));
print(PatternProblem2(inputValue))