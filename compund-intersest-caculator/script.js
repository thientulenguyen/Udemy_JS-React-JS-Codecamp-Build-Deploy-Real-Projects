function caculate(){
    const totalAmount = document.getElementById("total-amount");
    const principalNum = document.getElementById("principal");
    const rateNum = document.getElementById("rate");
    const yearsNum = document.getElementById("years");
    const timesNum = document.getElementById("times");

    let principal = principalNum.value * 1000;
    let rate = rateNum.value/100;
    let years = yearsNum.value;
    let times = timesNum.value;

    principal = principal < 0 ? 0 : principal;
    rate = rate < 0 ? 0 : rate; 
    years = years < 0 ? 0 : years;
    times = times < 0 ? 0 : times;
    
    const resultNum = principal * Math.pow((1 + rate/times), times * years);

    totalAmount.textContent = resultNum.toLocaleString("vi-VN", {style: "currency", currency: "VND"});
}