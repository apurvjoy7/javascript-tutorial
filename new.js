function isLeapYear(year){
    if(typeof year!='number'||!Number.isInteger(year) || year < 0){
        return false;
    }
    if((year %4 ==0 && year%100 !==0) || (year % 400 ==0)){
        return true;
    }
    return false;
}

console.log(isLeapYear(-2000));