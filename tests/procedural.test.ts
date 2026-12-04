import {test} from "node:test";
import assert from "node:assert/strict";
import {prepareCurriculum,prepareAssessment} from "../src/procedural.ts";
const lesson={id:"a",objective:"o",criterion:"c",prerequisites:[],contentRefs:["r"],practiceRef:"p",minutes:20};
test("prerequisites precede lessons",()=>assert.deepEqual(prepareCurriculum({curriculumRef:"c",revisionRef:"v",lessons:[{...lesson,id:"b",prerequisites:["a"]},lesson]}).order,["a","b"]));
test("cycle rejected",()=>assert.throws(()=>prepareCurriculum({curriculumRef:"c",revisionRef:"v",lessons:[{...lesson,prerequisites:["a"]}]})));
test("missing evidence prevents score",()=>assert.equal(prepareAssessment({attemptRef:"a",rubricRevisionRef:"v",criteria:[{id:"c",weight:10000,status:"met"}]}).proposedScoreBasisPoints,null));
test("score is proposed only",()=>{const x=prepareAssessment({attemptRef:"a",rubricRevisionRef:"v",criteria:[{id:"c",weight:7500,status:"met",evidenceRef:"e"},{id:"d",weight:2500,status:"not_met",evidenceRef:"f"}]});assert.equal(x.proposedScoreBasisPoints,7500);assert.equal(x.officialGrade,false);assert.equal(x.credentialIssued,false);});
