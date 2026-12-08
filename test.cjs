const a=require('node:assert/strict'),r=require('./geometry.js');
a.deepEqual(r(200,100,100,100,'contain'),{x:0,y:25,width:100,height:50});
a.deepEqual(r(200,100,100,100,'cover'),{x:-50,y:0,width:200,height:100});
a.deepEqual(r(100,200,100,100,'contain'),{x:25,y:0,width:50,height:100});
a.throws(()=>r(0,100,100,100,'contain'));a.throws(()=>r(100,100,100,100,'bad'));
console.log('5 geometry checks passed');
