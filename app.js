 var per = prompt("enter your percentage")

 var grade ;
 if (per >= 80 && per <= 100) {
  grade = "A+"
} 
  else if (per >= 70 && per < 80) {
  grade = "A"
} 
else if (per >= 60 && per < 70) {
  grade = "B"
} 
else if (per >= 50 && per < 60) {
  grade = "C"
}
else if (per >= 40 && per < 50) {
  grade = "D"
} 
else if (per >= 35 && per < 40) {
  grade = "E"
} 
 else if (per < 35 && per > 0) {
  grade = "FAIL 😔"
} 
else 
  grade = "Invalid percentage"


var age = +prompt("enter your age")

if (age >= 18) {
  document.writeln("You are eligible for CNIC")
} 
 else {
  document.writeln("You are NOT eligible for CNIC")
}

 


