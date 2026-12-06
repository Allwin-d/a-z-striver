const PatternProblem2 = (val: number) => {
  let result = "";

  //lets say the input value is 3 ,
  //then this for loop should run 3 times , which creates 3 rows
  for (let i = 1; i <= val; i++) {
    //this for loop should fill up column based on the outer loop value
    for (let j = 0; j < i; j++) {
      result = result + "*";
    }
    if (i < val) {
      result = result + "\n";
    }
  }
  return result;
};

const userInput = Number(process.argv[2]);
console.log("Answer :");
console.log(PatternProblem2(userInput));

//answer :
// *
// **
// ***
// ****
// *****
