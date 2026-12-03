import { languageMap } from './languageMap';
import { EditorView, basicSetup } from 'codemirror';

let params = new URLSearchParams(document.location.search);

function wtob(string) {
  return atob(string.replace("-", "+").replace("_", "/"))
}

let path = wtob(params.get("filePath"))

let file = ""

let url = path.slice(path.indexOf("/")+1)

let extension = path.slice(path.lastIndexOf(".")+1)

console.log(url)
console.log(extension)

if (path.split("/")[0] == "%") {
    file = await (await fetch("../"+url)).text()
}

const editor = new EditorView({
  doc: file,
  extensions: [basicSetup, languageMap.get(extension)],
  parent: document.querySelector('.editor')
});