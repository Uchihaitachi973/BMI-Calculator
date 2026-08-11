function CalculateBmi() {
    event.preventDefault()
    let w;
    let bmi;
    let h;

    w = document.getElementById("weight").value;
    h = document.getElementById("height").value;
    
    bmi = w/h**2;

    document.getElementById("answer").textContent = `Your BMI is ${bmi} Kg/m^2`
    







}
