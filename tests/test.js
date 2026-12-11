"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+": "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);});

t("convidado válido",()=>assert.deepStrictEqual(C.validar({nome:"Ana",confirmacao:"Confirmado",acompanhantes:2}),[]));
t("exige nome",()=>assert.ok(C.validar({confirmacao:"Confirmado"}).length));
t("confirmação conhecida",()=>assert.ok(C.validar({nome:"Ana",confirmacao:"Talvez"}).length));
t("acompanhante inteiro",()=>assert.ok(C.validar({nome:"Ana",confirmacao:"Confirmado",acompanhantes:1.5}).length));
t("pessoas confirmadas somam acompanhantes",()=>assert.strictEqual(C.pessoasConfirmadas([{confirmacao:"Confirmado",acompanhantes:2},{confirmacao:"Confirmado",acompanhantes:0},{confirmacao:"Não vem",acompanhantes:5}]),4));
t("pendente só com presente e sem agradecimento",()=>assert.strictEqual(C.agradecimentosPendentes([{nome:"Ana",presente:"Livro",agradecido:false},{nome:"Bia",presente:"",agradecido:false},{nome:"Caio",presente:"Manta",agradecido:true}]).length,1));
t("resumo",()=>assert.deepStrictEqual(C.resumo([{confirmacao:"Confirmado",acompanhantes:1,presente:"Livro",agradecido:false}]).map(x=>x[1]),[1,2,1,1]));
t("painel nomeia pendente",()=>assert.ok(C.painelExtra([{nome:"Ana",presente:"Livro"}]).linhas[0].includes("Ana")));
t("normaliza espaços",()=>assert.strictEqual(C.normalizar({nome:"  Ana  ",acompanhantes:""}).acompanhantes,0));

t("CSV seguro contra fórmula",()=>{const r=C.normalizar({});r.nome="=2+2";const csv=C.gerarCSV([r]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio tem cabeçalho",()=>assert.ok(C.gerarCSV([]).length>10));
console.log(n+"/"+n+" testes passaram.");
