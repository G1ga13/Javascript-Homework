function twoNumber(x, y) {
    console.log(x * y);
}

twoNumber(10, 10)

function checkAge(age) {
 if (age >= 18) {
    console.log("თქვენ ხართ სრულწლოვანი");
 } else {
    console.log("თქვენ არ ხართ სრულწლოვანი");
 }
}

checkAge(19)

function isEvenOrOdd(num) {
    if (num % 2 === 0) {
       console.log("რიცხვი ლუწია");   
    } else {
        console.log("რიცხვი კენტია"); 
    }
}

isEvenOrOdd(8)

function getDayName(dayNumber) {
    switch (true) {
        case dayNumber === 1:
            console.log("ორშაბათია");
            break;
        case dayNumber === 2:
            console.log("სამშაბათია"); 
            break;
        case dayNumber === 3:
            console.log("ოთხშაბათია");
            break;
        case dayNumber === 4:
            console.log("ხუთშაბათია"); 
            break;
        case dayNumber === 5:
            console.log("პარასკევია");
            break;
        case dayNumber === 6:
            console.log("შაბათია"); 
            break;
        case dayNumber === 7: 
            console.log("კვირაა");
            break;
    }
}

getDayName(7)


function compareNumbers(a, b) {
   if (a > b) {
    console.log("პირველი რიცხვი უფრო დიდია");
   } else if (a < b) {
     console.log("მეორე რიცხვი უფრო დიდია");
   } else if (a = b) {
    console.log("ორივე რიცხვი ტოლია");
   }
}

compareNumbers(10,10)

function calculator(a, b, operator) {
    switch (a, b, operator) {
        case operator = "+":
            console.log(a + b);
            break;
        case operator = "-":
            console.log(a - b);
            break;
        case operator = "*":
            console.log(a * b);
            break;
        case operator = "/":
            console.log(a / b);
            break;     
    }
}


calculator(10, 12, "+")


 function findMax(a, b, c) {
    if (a > b && a > c) {
        console.log( "პირველი არის ყველაზე დიდი რიცხვი");
    } else if (b > a && b > c) {
        console.log("მეორე არის ყველაზე მაღალი რიცხვი");
    } else if (c > a && c > b) {
        console.log("მესამე არის ყველაზე მაღალი რიცხვი");
    }
 }


 findMax(3, 1, 6)