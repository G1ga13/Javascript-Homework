function twoNumber(x, y) {
  console.log(x * y);
}

twoNumber(10, 10);

function checkAge(age) {
  if (age >= 18) {
    console.log("თქვენ ხართ სრულწლოვანი");
  } else {
    console.log("თქვენ არ ხართ სრულწლოვანი");
  }
}

checkAge(19);

function isEvenOrOdd(num) {
  if (num % 2 === 0) {
    console.log("რიცხვი ლუწია");
  } else {
    console.log("რიცხვი კენტია");
  }
}

isEvenOrOdd(8);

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

getDayName(7);

function compareNumbers(a, b) {
  if (a > b) {
    console.log("პირველი რიცხვი უფრო დიდია");
  } else if (a < b) {
    console.log("მეორე რიცხვი უფრო დიდია");
  } else if ((a = b)) {
    console.log("ორივე რიცხვი ტოლია");
  }
}

compareNumbers(10, 10);

function calculator(a, b, operator) {
  switch ((a, b, operator)) {
    case (operator = "+"):
      console.log(a + b);
      break;
    case (operator = "-"):
      console.log(a - b);
      break;
    case (operator = "*"):
      console.log(a * b);
      break;
    case (operator = "/"):
      console.log(a / b);
      break;
  }
}

calculator(10, 12, "+");

function findMax(a, b, c) {
  if (a > b && a > c) {
    console.log(`${a} არის ყველაზე დიდი რიცხვი`);
  } else if (b > a && b > c) {
    console.log(`${b} არის ყველაზე დიდი რიცხვი`);
  } else if (c > a && c > b) {
    console.log(`${c} არის ყველაზე დიდი რიცხვი`);
  }
}

findMax(3, 1, 6);

function checkSign(num) {
  if (num >= 0) {
    console.log("რიცხვი დადებითია");
  } else if (num < 0) {
    console.log("რიცხვი უარყოფითია");
  } else {
    console.log("არვიცი");
  }
}

checkSign(-5);

function getMonthName(monthNumber) {
  switch (true) {
    case monthNumber === 1:
      console.log("იანვარი");
      break;
    case monthNumber === 2:
      console.log("თებერვალი");
      break;
    case monthNumber === 3:
      console.log("მარტი");
      break;
    case monthNumber === 4:
      console.log("აპრილი");
      break;
    case monthNumber === 5:
      console.log("მაისი");
      break;
    case monthNumber === 6:
      console.log("ივნისი");
      break;
    case monthNumber === 7:
      console.log("ივლისი");
      break;
    case monthNumber === 8:
      console.log("აგვისტო");
      break;
    case monthNumber === 9:
      console.log("სექტემბერი");
      break;
    case monthNumber === 10:
      console.log("ოქტომბერი");
      break;
    case monthNumber === 11:
      console.log("ნოემბერი");
      break;
    case monthNumber === 12:
      console.log("დეკემბერი");
      break;
  }
}

getMonthName(12);

function multiplyIfGreaterThanFive(num) {
  if (num >= 5) {
    return console.log(num * 10);
  } else {
    console.log("რიცხვი მცირეა");
  }
}

multiplyIfGreaterThanFive(15);

function getSeason(seasonNumber) {
  switch (true) {
    case seasonNumber === 1:
      console.log("გაზაფხული");
      break;
    case seasonNumber === 2:
      console.log("ზაფხული");
      break;
    case seasonNumber === 3:
      console.log("შემოდგომა");
      break;
    case seasonNumber === 4:
      console.log("ზამთარი");
      break;
  }
}

getSeason(4);

function checkPrice(price) {
  if (price > 100) {
    console.log("ფასი მაღალია");
  } else if (price < 100) {
    console.log("ფასი დაბალია");
  } else {
    console.log("ფასი ნორმალურია");
  }
}

checkPrice(99);

// მეთოთხმეტე დავალების პირობა ვერ გავიგე

function positiveSum(a, b) {
  if (a >= 0 && b >= 0) {
    console.log(a + b);
  } else {
    console.log("მინიმუმ ერთი რიცხვი უარყოფითია");
  }
}

positiveSum(3, -12);
