
// Converting studentAge to a whole number.
// I used parseInt() to convert the string "19" because studentAge(19) should be a whole number and not a string.
let studentAge = "19";
let convertToWholeNumber = parseInt(studentAge);
console.log("Student age as a whole number:", convertToWholeNumber)

//Converting examScore to a decimal number.
// I used parseFloat() to convert the string "74.5" because examScore (74.5) should be a decimal number and not a string.
let examScore = "74.5";
let parsedDecimalNumber = parseFloat(examScore);
console.log("Exam score as a decimal number:", parsedDecimalNumber);

//Converting passMark using Number().
// I used Number() to convert the string "50" because passMark (50) should be a number and not a string.
let passMark = "50";
let convertToNumber = Number(passMark);
console.log("Pass mark as a number:", convertToNumber);

//Converting studentName to a string.
// I used string() to convert the number 101 because studentName (101) should be a string and not a number.
let studentName = 101;
let convertToString = String("John Jojo");
console.log("Student name as a string:", convertToString);

//Using the converted values, to check if examScore > passMark and logging the boolean result.
let studentPassed = examScore > passMark;
let isPassed = Boolean(studentPassed);
console.log("Is the student passed?", isPassed);