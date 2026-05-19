

const NUM1 = (document.getElementById("num1"));
const NUM2 = (document.getElementById("num2"));



 function suma() {

            
            let num1Value = parseInt(NUM1.value)
            let num2Value = parseInt(NUM2.value)

            let numMayor = Math.max(num1Value, num2Value);
            let numMenor = Math.min(num1Value, num2Value);

            let total = 0;
            let resultado = "";

            for (let i = numMenor; i <= numMayor; i++) {

                total += i;

                resultado += (i < numMayor)
                    ? i + "+"
                    : i;

            }

            document.getElementById("resultado").textContent =
                resultado + " = " + total;
        }
     
    
    
    






