const form = document.querySelector("form");
// console.log(form);

form.addEventListener("submit", function(event) {
    event.preventDefault();
    // console.log(event.target.height.value);
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#result');
    const category = document.querySelector('#category');

    if(isNaN(height) || height <= 0)
    {
        result.innerHTML = `Please give a valid height. ${height} is not valid`;
    } else if(isNaN(weight) || weight <= 0)
    {
        result.innerHTML = `PLease give a valid weight. ${weight} is not valid.`;
    } else 
    {
        const bmi = parseInt((weight / ((height / 100) ** 2)).toFixed(2));
        result.innerHTML = `<span>${bmi}</span>`;
        if(bmi < 18.5)
        {
            category.innerHTML = `<span> Underweight </span>`;
            category.style.color = "blue";
        } else if(bmi >= 18.5 && bmi < 25)
        {
            category.innerHTML = `<span> Normal Weight </span>`;
            category.style.color = "green";
        } else if(bmi >= 25 && bmi < 30)
        {
            category.innerHTML = `<span> Over Weight </span>`;
            category.style.color = "orange";
        } else if(bmi >= 30 && bmi < 35)
        {
            category.innerHTML = `<span> Obesity (Class 1) </span>`;
            category.style.color = "red";
        } else if(bmi >= 35 && bmi < 40)
        {
            category.innerHTML = `<span> Obesity (Class 2) </span>`;
            category.style.color = "darkred";
        } else
        {
            category.innerHTML = `<span> Obesity (Class 3) </span>`;
            category.style.color = "maroon";
        }
    }
})