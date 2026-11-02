const fs = require("fs");
const dir = "/tmp/ftr-webp";
let man = {};
try { man = JSON.parse(fs.readFileSync(dir + "/manifest.json", "utf8")); } catch {}
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webp") && !man[f.slice(0, -5)]);
console.log(files.length, "to upload");
for (const f of files) {
  const b64 = fs.readFileSync(dir + "/" + f).toString("base64");
  try {
    const r = await framer.uploadImage({ image: "data:image/webp;base64," + b64, name: "ftr-" + f.slice(0, -5) });
    man[f.slice(0, -5)] = r.url.split("/images/")[1];
    fs.writeFileSync(dir + "/manifest.json", JSON.stringify(man, null, 1));
  } catch (e) { console.log("ERR", f, String(e.message || e).slice(0, 120)); }
}
console.log(Object.keys(man).length, "in manifest");
