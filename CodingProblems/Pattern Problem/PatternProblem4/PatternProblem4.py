def PatternProblem4(val) :
      result = ""
      for i in range(val) : 
            for _ in range(i+1):
                  result = result + str(i+1)
            result = result + "\n"
      return result


input_value = int(input("Enter a Number : \n"))
print(PatternProblem4(input_value))