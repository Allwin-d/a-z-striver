def PatternProblem3(val:int):
    result = ""
    for x in range(val): #this is for the outer loop 
        for j in range(x+1):
            result = result + str(j+1)
        result = result + "\n"
    return result


input_value = int(input("Enter a Number : \n"))
print(PatternProblem3(input_value))