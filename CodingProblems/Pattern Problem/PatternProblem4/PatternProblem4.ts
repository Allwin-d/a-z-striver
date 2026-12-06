const PatternProblem4 = (val: number) => {
  let result = "";

  for (let i = 0; i < val; i++) {
    for (let j = 0; j < i + 1; j++) {
      result = result + (i + 1);
    }
    result = result + "\n";
  }
  return result;
};

const inputValue = Number(process.argv[2]);
console.log("Answer : ");
console.log(PatternProblem4(inputValue));


