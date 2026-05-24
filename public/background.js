chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: "https://chatgpt.com/" });
});
