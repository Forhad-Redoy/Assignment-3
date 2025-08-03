/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here


for (var i = 1; i <= lastDay; i++) {
  var medicineDay = (i - 1) % 3;
  
  if (medicineDay === 2) {
    console.log(i + " - " +"medicine");
    
  } else {
    console.log(i + " - " +"rest");
  }
}


