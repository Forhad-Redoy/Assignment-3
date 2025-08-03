/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

// const weight = 64 / ((1.61) ^ 2);
// if(weight < 18.5){
//     console.log("you are underweight")
// }
// else if(weight >= 18.5 && weight <= 24.9){
//     console.log("you are normal")
// }
// else if(weight >= 25 && weight <= 29.9){
//     console.log("you are overweight")
// } 
// else{
//     console.log("you are obese")
// }
var firstTag ="#"
if(firstTag === "#"){
    console.log("Store");
    
}
else if(fileName.endsWith("pdf") || fileName.endsWith("docx")){
    console.log("Store");
    
}
else{console.log("Delete");
}