['seg','views','qtd'].forEach(function(id){
var el=$(id);
el.addEventListener('input',calc);
el.addEventListener('blur',function(){fmtInput(el)});
});
document.querySelectorAll('input[type=checkbox],input[type=radio]').forEach(function(el){el.addEventListener('change',calc)});
calc();
