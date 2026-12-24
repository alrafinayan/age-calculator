const test=require("node:test");const assert=require("node:assert/strict");const {exactAge,isWithinAgeLimit}=require("../src/age");
test("exact age",()=>assert.deepEqual(exactAge("2000-01-15","2026-12-24"),{years:26,months:11,days:9}));
test("birthday not yet reached",()=>assert.deepEqual(exactAge("2000-12-25","2026-12-24"),{years:25,months:11,days:29}));
test("job age limit 21-32",()=>{assert.equal(isWithinAgeLimit("2000-06-01",21,32,"2026-11-01"),true);assert.equal(isWithinAgeLimit("1990-06-01",21,32,"2026-11-01"),false);});
