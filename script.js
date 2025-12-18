var maDiv = document.getElementById('coucou');
var miaou = document.getElementById('miaou');
var body = document.body
miaou.addEventListener('click',(e) =>{
    if(miaou.classList == 'red'){
        miaou.classList.remove('red');
        miaou.classList.add('divNonColor')
    }else{
        miaou.classList.add('red');
        miaou.classList.remove('divNonColor');
    }
})
maDiv.addEventListener('mouseover', (e)=>{
    maDiv.style.visibility = 'hidden';
})
body.addEventListener('click',(e) =>{
    maDiv.style.visibility = 'visible';
})

