function getGrade(marks){
    if(marks < 50){
        return "Fail";
    } else if(marks < 75){
        return "C";
    } else if(marks < 90){
        return "B";
    } else {
        return "A";
    }
}

console.log(`For marks of 78 you get a grade of: ${getGrade(78)}`);