let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

arr.forEach(buttons => {
    buttons.addEventListener('click',(e) => {
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value = string;
        }
        else if(e.target.innerHTML == 'AC'){
            string = "";
            input.value = string;
        }
        else if(e.target.innerHTML == 'Del'){
            string = string.substring(0,string.length-1);
            input.value = string ;
        }
        else if(e.target.innerHTML == 'x^2'){
            string = Number(string)**2;
            input.value = string;
        }
        else if(e.target.innerHTML == '√'){
            string = Math.sqrt(Number(string));
            input.value = string;
        }
        else if(e.target.innerHTML == '1/x'){
            string = 1 / Number(string);
            input.value = string;
        }
        else{
            string += e.target.innerHTML;
            input.value = string;
        }
    })
})
