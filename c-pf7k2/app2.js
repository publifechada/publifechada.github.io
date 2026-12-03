function calc(){
var seg=num($('seg').value), views=num($('views').value), qtd=num($('qtd').value);
var yes=[].slice.call(document.querySelectorAll('#quiz input:checked')).length;
var rate=RATES[yes], level=NAMES[yes];
$('levelTxt').innerHTML='Seu nível: <b>'+level+'</b> · R$ '+rate+' a cada mil seguidores.';
var out=$('out');
if(!seg){out.innerHTML='<div class="note">Coloque seus seguidores no passo 1 para ver o resultado.</div>';return}
var aud = views ? (seg+views)/2 : seg;
var base=Math.max(MIN, aud/1000*rate);
var piso=Math.max(MIN, aud/1000*PISO_RATE);
var tipo=parseFloat((document.querySelector('input[name=tipo]:checked')||{value:1}).value);
var add=0;['collab','ads','excl'].forEach(function(id){if($(id).checked)add+=parseFloat($(id).value)});
var unit=round10(Math.max(MIN, base*tipo)*(1+add));
var floor=round10(Math.max(MIN, piso*tipo)*(1+add));
var ask=round10(unit*1.15);
var html='<div class="result"><div class="k">Preço sugerido por entrega</div><div class="big">'+brl(unit)+'</div>'+
'<p>Abra a negociação em <b>'+brl(ask)+'</b> e não feche abaixo de <b>'+brl(floor)+'</b>.</p>';
if(qtd){
var desc=parseFloat((document.querySelector('input[name=meses]:checked')||{value:0}).value);
var mes=round10(unit*qtd*(1-desc));
html+='<div class="rows"><div class="row"><span>'+qtd+' entregas por mês</span><b>'+brl(unit*qtd)+'</b></div>'+
(desc?'<div class="row"><span>Desconto por contrato ('+Math.round(desc*100)+'%)</span><b>- '+brl(unit*qtd*desc)+'</b></div>':'')+
'<div class="row"><span>Valor mensal do pacote</span><b>'+brl(mes)+'</b></div></div>';
}
html+='</div>';
if(views && views>seg*1.3) html+='<div class="note"><b>Seus Reels entregam mais que seus seguidores.</b> Mostre isso no mídia kit com prints: é o melhor argumento para cobrar no nível premium.</div>';
if(views && views<seg*0.3) html+='<div class="note"><b>Suas visualizações estão bem abaixo dos seguidores.</b> Uma loja atenta vai perceber. Use o preço sugerido e foque em mostrar resultado de vendas e cupom.</div>';
if(unit>3000) html+='<div class="note warn"><b>Atenção ao teto do varejo local.</b> Poucas lojas de cidade pagam esse valor por uma entrega avulsa. Em vez de baixar o preço, ofereça pacote mensal e procure marcas maiores, inclusive de fora do estado.</div>';
html+='<button type="button" id="copy">Copiar resumo para a proposta</button><div class="copied" id="copied"></div>';
out.innerHTML=html;
$('copy').addEventListener('click',function(){
var t='Preço sugerido por entrega: '+brl(unit)+'\nAbrir negociação em: '+brl(ask)+'\nNão fechar abaixo de: '+brl(floor);
if(qtd){t+='\nPacote mensal ('+qtd+' entregas): '+brl(round10(unit*qtd*(1-parseFloat((document.querySelector('input[name=meses]:checked')||{value:0}).value))))}
try{navigator.clipboard.writeText(t).then(function(){$('copied').textContent='Resumo copiado.'},function(){$('copied').textContent='Não foi possível copiar. Selecione e copie os valores acima.'})}
catch(e){$('copied').textContent='Não foi possível copiar. Selecione e copie os valores acima.'}
});
}
