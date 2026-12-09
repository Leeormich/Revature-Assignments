function simpleInterest(principal, rateOfInterest, timePeriod){
    let interest = (principal * rateOfInterest * timePeriod) / 100
    console.log(`Simple Interest: ${interest} | Total Amount: ${principal + interest}`)
}

simpleInterest(10000, 5, 10);
