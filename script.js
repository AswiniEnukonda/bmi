document.getElementById("bmiForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    if (height > 0 && weight > 0) {
        // Convert height from centimeters to meters
        height /= 100;
        let bmi = (weight / (height * height)).toFixed(2);
        let category = "";

        if (bmi < 18.5) category = "Underweight";
        else if (bmi < 24.9) category = "Normal weight";
        else if (bmi < 29.9) category = "Overweight";
        else category = "Obese";

        document.getElementById("result").innerHTML =
            `Your BMI is <strong>${bmi}</strong> (${category})`;
    } else {
        document.getElementById("result").innerHTML = "Please enter valid values.";
    }
});
  