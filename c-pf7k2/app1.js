var RATES=[10,10,15,15,20];
var NAMES=['mercado','mercado','bem posicionado','bem posicionado','premium'];
var MIN=150, PISO_RATE=5;
var $=function(id){return document.getElementById(id)};
function num(v){v=String(v||'').replace(/[^\d]/g,'');return v?parseInt(v,10):0}
function brl(v){return 'R$ '+Math.round(v).toLocaleString('pt-BR')}
function round10(v){return Math.round(v/10)*10}
function fmtInput(el){var n=num(el.value);el.value=n?n.toLocaleString('pt-BR'):''}
