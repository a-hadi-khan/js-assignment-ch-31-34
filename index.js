// // question 01

 var current_date = new Date()
 console.log(current_date);


// // question 02

 var current_date = new Date()

 var months = [
     "jan",
     "feb",
     "march",
     "april",
     "may",
     "june",
     "july",
     "aug",
     "sep",
     "oct",
     "nov",
     "dec"
 ]
 var current_month_index = current_date.getMonth()
 var current_month_name  = months[current_month_index]
    
 console.log(current_month_name);


// question 03

 var date = new Date()

 var days = [
     "sunday",
     "monday",
     "tuesday",
     "wednesday",
     "thursday",
     "friday",
     "saturday",
 ]
 var dayIndex = date.getDay()
 var dayName = days[dayIndex]
 var slice_day = dayName.slice(0,3)
 console.log(slice_day);


// question 04

 const myDate = new Date()

 var days = [
     "sunday",
     "monday",
     "tuesday",
     "wednesday",
     "thursday",
     "friday",
     "saturday",
 ]

 var dayIndex = myDate.getDay()

 var dayName = days[dayIndex]

 if (dayName == "saturday" || "sunday") {
     alert("today is fun day.")
 }
 console.log(dayName);


// question 05

 var date = new Date()
 var just_date = date.getDate()

 if (just_date <= 15) {
     console.log("first fifteen days of the month.");
 }


 //question 06

 var change_date = new Date()

 var change_time = change_date.getTime()

 var Minutes = change_time / (1000 * 60) 
 var Seconds = change_time / (1000 * 60) / 60
 console.log("Minutes since midnight, Jan. 1, 1970: " + Minutes);
 console.log("Seconds since midnight, Jan. 1, 1970: " + Seconds);



 // question 07

 var date = new Date()
 console.log(date);

 if (date.getTime() >= "0:00:00" && date.getTime() <= "11:59:59" ) {
     log("am")
 } else {
     console.log("pm");
 }


// question 08

 var laterDate = new Date("dec, 31 , 2020")
 console.log(laterDate);


 //question 09

 var ramzanDate = new Date("june,18,2015") 
 var current_date = new Date()
 var calculate = current_date - ramzanDate
 const days_since_ramadan = Math.floor(calculate / (1000 * 60 * 60 * 24));
 console.log(days_since_ramadan);


 //question 10

 var current_date = new Date()
 var refrenceDate = new Date('january,1,2023')
 var elapsedSeconds = Math.floor((current_date - refrenceDate) / 1000);
 console.log(elapsedSeconds);


// question 11

 var date = new Date()
 var current_hour = date.getHours()
 date.setHours(current_hour - 1);
 console.log("its 1 hour ago " + date);
 console.log(new Date());


// question 12

 var date = new Date()
 date.setFullYear(date.getFullYear() - 100) 
 alert(date);


// question 13

 var userAge = prompt("write your age here....")
 userAge = parseInt(userAge)

 var currentYear = new Date().getFullYear()
 var birthYear = currentYear - userAge
 console.log(birthYear);


// question 14

 var userName = prompt("writh your name..")
 var month = prompt("writh month..")
 var numOfUnits = prompt("write your units here....")
 var chargesPerUnits = 10
 var NetAmountPayable = chargesPerUnits * numOfUnits;
 var latePayment = NetAmountPayable + 100;
 var GrossAmountPayable = latePayment + latePayment;

 console.log("name = " + userName);
 console.log("month = " + month);
 console.log("number Of Units = " + numOfUnits);
 console.log("charges Per Units = " + chargesPerUnits);
 console.log("Net Amount Payable = " + NetAmountPayable);
 console.log("late Payment = " + latePayment);
 console.log("Gross Amount Payable = " + GrossAmountPayable);