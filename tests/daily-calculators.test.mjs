import test from 'node:test';
import assert from 'node:assert/strict';
import {loanEmi,sipValue,sipForGoal,fdMaturity,rdMaturity,budgetPlan} from '../lib/calculator-math.mjs';
const near=(a,b,t=1)=>assert.ok(Math.abs(a-b)<=t,`${a} not near ${b}`);
test('loan EMI matches the standard formula and shows fee with GST',()=>{
 const r=loanEmi({amount:500000,rate:12,months:60,feePercent:2});
 near(r.emi,11122.22,0.1);near(r.interest,167333.4,5);near(r.fee,11800,0.01);
 assert.equal(r.years.length,5);assert.equal(r.years.at(-1).balance,0);
 near(loanEmi({amount:12000,rate:0,months:12}).emi,1000,0.001);
 assert.equal(loanEmi({amount:'',rate:12,months:12}),null);assert.equal(loanEmi({amount:1000,rate:12,months:0}),null);
});
test('SIP value, goal amount and step-up are consistent',()=>{
 const a=sipValue({monthly:5000,annualReturn:0,years:10});near(a.value,600000,0.01);near(a.gain,0,0.01);
 const b=sipValue({monthly:5000,annualReturn:12,years:10});assert.ok(b.value>1100000&&b.value<1170000);
 const up=sipValue({monthly:5000,annualReturn:12,years:10,stepUp:10});assert.ok(up.value>b.value&&up.invested>b.invested);
 const g=sipForGoal({goal:b.value,annualReturn:12,years:10});near(g.monthly,5000,0.5);
 assert.equal(sipForGoal({goal:100000,annualReturn:10,years:5,current:200000}).monthly,0);
 assert.equal(sipValue({monthly:5000,annualReturn:12,years:0}),null);
});
test('FD and RD use quarterly compounding',()=>{
 near(fdMaturity({principal:100000,rate:7,months:12}).maturity,107185.9,0.5);
 const rd=rdMaturity({monthly:1000,rate:7,months:12});assert.equal(rd.deposited,12000);assert.ok(rd.interest>400&&rd.interest<520);
 assert.equal(fdMaturity({principal:0,rate:7,months:12}),null);
});
test('budget plan compares with 50/30/20 and handles overspending',()=>{
 const p=budgetPlan({income:50000,needs:20000,wants:10000,emi:5000});
 assert.equal(p.saving,15000);assert.equal(p.needsPct,50);assert.equal(p.emiPct,10);assert.equal(p.target.saving,10000);
 assert.ok(budgetPlan({income:30000,needs:25000,wants:10000}).saving<0);
 assert.equal(budgetPlan({income:0,needs:1,wants:1}),null);
});
