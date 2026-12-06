const PatternProblem1 = (val: number) => {
  //let say the input value is 4 ,
  //then there should be totally 4 rows...,
  //and each row should be printed with value in 4 column

  let row = "";
  //runs for every new row..
  for (let i = 0; i < val; i++) {
    //it prints value in every column...
    for (let j = 0; j < val; j++) {
      row = row + "*";
    }
    row = row + "\n";
  }
  return row;
};

const userInput = Number(process.argv[2]);
console.log("User Input: ", userInput);
console.log("Answer: \n", PatternProblem1(userInput));
