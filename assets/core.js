(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.ChaBebeCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csvGenerico(registros,colunas){var linhas=[colunas.map(function(c){return c[0];})];(registros||[]).forEach(function(r){linhas.push(colunas.map(function(c){var v=typeof c[1]==="function"?c[1](r):r[c[1]];return typeof v==="boolean"?(v?"Sim":"Não"):v;}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function dinheiro(v){return (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function contarPor(registros,campo){var m={};(registros||[]).forEach(function(r){var k=texto(r[campo])||"Sem classificação";m[k]=(m[k]||0)+1;});return m;}

function validar(r){var e=[];r=r||{};if(!texto(r.nome))e.push("Informe o nome do convidado.");if(["Aguardando resposta","Confirmado","Não vem"].indexOf(texto(r.confirmacao))<0)e.push("Escolha a situação da confirmação.");var a=r.acompanhantes===""||r.acompanhantes==null?0:numero(r.acompanhantes);if(!Number.isInteger(a)||a<0||a>20)e.push("Os acompanhantes devem ser um número inteiro entre 0 e 20.");return e;}
function normalizar(r){return {id:texto(r.id),nome:texto(r.nome),relacao:texto(r.relacao),confirmacao:texto(r.confirmacao),acompanhantes:r.acompanhantes===""||r.acompanhantes==null?0:numero(r.acompanhantes),presente:texto(r.presente),mensagem:texto(r.mensagem),agradecido:!!r.agradecido};}
function pessoasConfirmadas(rs){return (rs||[]).filter(function(r){return r.confirmacao==="Confirmado";}).reduce(function(s,r){return s+1+(numero(r.acompanhantes)||0);},0);}
function agradecimentosPendentes(rs){return (rs||[]).filter(function(r){return texto(r.presente)&&!r.agradecido;});}
function resumo(rs){rs=rs||[];return [["Convidados anotados",rs.length],["Pessoas confirmadas com acompanhantes",pessoasConfirmadas(rs)],["Presentes anotados",rs.filter(function(r){return texto(r.presente);}).length],["Agradecimentos pendentes",agradecimentosPendentes(rs).length]];}
function painelExtra(rs){var p=agradecimentosPendentes(rs);return {titulo:"Quem ainda falta agradecer",linhas:p.length?p.map(function(r){return r.nome+": "+r.presente;}):["Nenhum agradecimento pendente nas suas anotações."]};}
function gerarCSV(rs){return csvGenerico(rs,[["Convidado","nome"],["Relação ou grupo","relacao"],["Confirmação","confirmacao"],["Acompanhantes","acompanhantes"],["Presente anotado","presente"],["Mensagem guardada","mensagem"],["Agradecido","agradecido"]]);}
return {escapeHtml:escapeHtml,numero:numero,dataValida:dataValida,validar:validar,normalizar:normalizar,pessoasConfirmadas:pessoasConfirmadas,agradecimentosPendentes:agradecimentosPendentes,resumo:resumo,painelExtra:painelExtra,gerarCSV:gerarCSV};
});
