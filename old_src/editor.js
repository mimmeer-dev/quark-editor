import { languageMap } from './languageMap';
import { EditorView, basicSetup } from 'codemirror';

let params = new URLSearchParams(document.location.search);

function wtob(string) {
  return atob(string.replace("-", "+").replace("_", "/"))
}

/**
 * Resolves the contents of a file
 * @param {string} path The path of the file ypu want to fetch
 * @returns An object about the file, containing path, the fetch location, content and the file extension
 */
async function resolveFile(path) {
    let file = ""
    let url = path.slice(path.indexOf("/")+1)
    let extension = path.slice(path.lastIndexOf(".")+1)
    let fetchDest = "unknown"
    if (path.split("/")[0] == "%") {
        fetchDest = "electronApp"
        file = await (await fetch("../"+url)).text()
    }
    return {
        "path": path,
        "fetchLocation": fetchDest,
        "content": file,
        "extension": extension
    }
}

let path = wtob(params.get("filePath"))
let file = await resolveFile(path)

const editor = new EditorView({
  doc: file.content,
  extensions: [basicSetup, languageMap.get(file.extension)],
  parent: document.querySelector('.editor')
});