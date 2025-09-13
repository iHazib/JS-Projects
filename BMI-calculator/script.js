const form = document.querySelector('form')

form.addEventListener('submit', (e) => {
   e.preventDefault();
   const height = parseInt(document.querySelector('#height').value)
   const weight = parseInt(document.querySelector('#weight').value)
   const results = document.querySelector('#results')

   if(height === '' || weight === '' || height <= 0 || weight <=0 || isNaN(height) || isNaN(weight)){
    results.innerText = 'Please enter valid values';
   }

   else{
    let r = weight / ((height/100)**2);
    let c = r.toFixed(1);
    if (r<18.6){
        results.innerText = `Your BMI : ${c} Underweight `
    }
    if(r>18.6 && r<24.9){
        results.innerText = `Your BMI : ${c} Normal`
    }
    if (r>24.9){
        results.innerText = `Your BMI : ${c} Overweight `
    }
  }
   
})

//height aur weight ko input kiya, agr nhi krunga toh kuch nhi value show honi chahiye. 
//

