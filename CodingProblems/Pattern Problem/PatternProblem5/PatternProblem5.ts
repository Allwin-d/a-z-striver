const PatternProblem5 =(val:number)=>{
    let result = "";

    for(let i = val ; i>=1 ; i--){
        for(let j = 0 ; j < i ; j++){
            result = result + "*"
        }
        result = result + "\n";
    }
    return result;
}

const input_value = Number(process.argv[2]);
console.log("Answer : ");
console.log(PatternProblem5(input_value))