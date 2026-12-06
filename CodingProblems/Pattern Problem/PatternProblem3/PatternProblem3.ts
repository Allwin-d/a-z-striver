const PatternProblem3 =(val : number)=>{
    let result = "";
    for(let i = 1 ; i<= val ; i++){
        for(let j =1 ; j<=i;j++){
            result = result + j
        }
        result = result + "\n";
    }
    return result;
}

const inputValue = Number(process.argv[2]);
console.log("Answer : ");
console.log(PatternProblem3(inputValue));