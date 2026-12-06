const PatternProblem6 =(val:number)=>{
    let result = "";
    for(let i = val ; i > 0 ; i--){
        for(let j = 1 ; j <= i ; j ++){
            result = result + String(j);
        }
        result = result + "\n";
    }
    return result;

}

const input_value = Number(process.argv[2]);
console.log("Answer : ");
console.log(PatternProblem6(input_value));