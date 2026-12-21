const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const catalog = JSON.parse(fs.readFileSync("dist/sources.json", "utf8"));
assert.equal(catalog.catalogVersion, 2);
assert.equal(catalog.sources.length, 1);
const info = catalog.sources[0];
assert.equal(info.id, "en.mangadex");
assert.equal(info.version, 6);
assert.equal(info.environment, "jsc");
const file = path.join("dist/sources", info.path + ".stt");
const source = fs.readFileSync(file, "utf8");
assert.match(source.slice(0,512), /"use httpclient"/);
const store = {get:async()=>null,string:async()=>null};
const manga = {id:"fixture",attributes:{originalLanguage:"ja",title:{en:"Fixture"},contentRating:"safe"},relationships:[]};
const requests=[];
class Client {
  async get(url,config) {
    requests.push({url,config});
    let body = {result:"ok",data:[manga],offset:0,total:1,limit:30};
    if(url.includes("/manga/fixture")) body={result:"ok",data:manga};
    if(url.includes("/chapter/")) body={result:"ok",data:{id:"chapter",attributes:{translatedLanguage:"en",pages:2},relationships:[{type:"manga",id:"fixture"}]}};
    if(url.includes("/at-home/")) body={result:"ok",baseUrl:"https://images.example",chapter:{hash:"fixture",data:["1.jpg","2.jpg"],dataSaver:[]}};
    return {status:200,json:async()=>body};
  }
}
(async()=>{
  const scope=vm.createContext({HttpClient:Client,ObjectStore:store});
  vm.runInContext(source,scope,{timeout:5000});
  const delegate=scope.SourcePackage.bootstrap();
  assert.equal((await delegate.getSearchResults({},1)).items[0].title,"Fixture");
  assert.equal((await delegate.getContent("fixture")).title,"Fixture");
  assert.deepEqual(Array.from(await delegate.getChapterPages("fixture","chapter"),p=>p.url),["https://images.example/data/fixture/1.jpg","https://images.example/data/fixture/2.jpg"]);
  assert.ok(requests.every(r=>r.config.headers["User-Agent"].startsWith("Soopey-Suwatte-MangaDex/")));
  fs.copyFileSync("../../LICENSE","dist/LICENSE");
  const license=path.join(path.dirname(require.resolve("@suwatte/toolchain")),"..","LICENSE");
  if(fs.existsSync(license)) fs.copyFileSync(license,"dist/SUWATTE_TOOLCHAIN_LICENSE");
  console.log("Compiled source list, directives, bootstrap, search, details, ordered pages and user agent verified.");
})().catch(e=>{console.error(e);process.exitCode=1});
