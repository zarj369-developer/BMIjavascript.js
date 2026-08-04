

function BmiCalculator (weight, height) {
    var bmi = weight / (height * height);
   
    return Math.floor (bmi);

}
var result = BmiCalculator(90, 1.68);
console.log (result);
    
