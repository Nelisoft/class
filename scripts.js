screen = document.querySelector('.screen')
inputs = document.querySelectorAll('input')
console.log(inputs);
inputs.forEach(a => {
    a.addEventListener('click', function (e){
        if(e.target.value =='c'){
            screen.innerHTML = ''
        }
        else if(e.target.value =='=') {
            try {
                screen.innerHTML = eval(screen.innerHTML)
            } catch (error) {
                screen.innerHTML = 'invalide synthax'
            }
            

        }
        else{
        screen.innerHTML += e.target.value
        }
        
    })
});


window.onload = function(){
   document.querySelector('.pre-loader').style.display = 'none'
}
