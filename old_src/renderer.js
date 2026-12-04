const editorView = document.getElementById("editor-view")
const tabBar = document.getElementById("tab-bar")
const allEditorTabs = new Map()
const tabHistory = []

function selectTab(i) {
  if (allEditorTabs.has(i)) {
    allEditorTabs.forEach((tab) => {
      tab.iframe.classList.remove("active")
      tab.tabBarItem.classList.remove("active")
    });
    allEditorTabs.get(i).iframe.classList.add("active")
    allEditorTabs.get(i).tabBarItem.classList.add("active")
    tabHistory.push(i)
  }
}

function selectTabFromElement(e) {
  selectTab(e.target.id)
}

function deleteTab(i) {
  if (allEditorTabs.has(i)) {
    /** @type {HTMLElement}*/
    let tabItm = allEditorTabs.get(i).tabBarItem
    for (const tabHistoryItem in tabHistory) {
      if (tabHistory[tabHistoryItem] == i) {
        tabHistory.splice(tabHistoryItem, 1)
      }
    }
    if (tabItm.classList.contains("active")) {
      selectTab(tabHistory[tabHistory.length-1])
    }
    allEditorTabs.get(i).iframe.remove()
    allEditorTabs.get(i).tabBarItem.remove()
    allEditorTabs.delete(i)
  }
}

function deleteTabFromButton(e) {
  deleteTab(e.currentTarget.parentElement.id)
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
  closeButton.onclick = deleteTabFromButton
  tab.appendChild(title)
  tab.appendChild(closeButton)
  tab.classList.add("tab-item")
  tab.id = self.crypto.randomUUID()
  tab.onclick = selectTabFromElement
  tabBar.appendChild(tab)
  allEditorTabs.set(tab.id,{
    "iframe": frame,
    "tabBarItem": tab
  })
  selectTab(tab.id)
}

addTab("%/welcome/main.md")
addTab("%/welcome/code.js")