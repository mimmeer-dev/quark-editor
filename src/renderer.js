const editorView = document.getElementById("editor-view")
const tabBar = document.getElementById("tab-bar")
const allEditorTabs = []

function selectTab(i) {
  for (const tab of allEditorTabs) {
    tab.iframe.classList.remove("active")
    tab.tabBarItem.classList.remove("active")
  }
  allEditorTabs[i].iframe.classList.add("active")
  allEditorTabs[i].tabBarItem.classList.add("active")
}

function btow(string) {
  return btoa(string).replace("+", "-").replace("/", "_")
}

/**
 * Open a new tab
 * @param {string} filePath The file path of the file to open
 */
function addTab(filePath) {
  let fileName = filePath.slice(filePath.lastIndexOf("/")+1)
  let frame = document.createElement("iframe");
  frame.src = `/editor/index.html?filePath=${btow(filePath)}`
  frame.classList.add("editor")
  editorView.appendChild(frame)

  let tab = document.createElement("div")
  let title = document.createElement("p")
  let closeButton = document.createElement("button")
  title.innerText = fileName
  closeButton.innerText = "x"
  tab.appendChild(title)
  tab.appendChild(closeButton)
  tab.classList.add("tab-item")
  tabBar.appendChild(tab)
  allEditorTabs.push({
    "iframe": frame,
    "tabBarItem": tab
  })
}

addTab("%/welcome/main.md")
addTab("%/welcome/main2.md")

selectTab(0)