let newFact = document.getElementById("fact")
let FactData = async () => {
   let res = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en")
   let data = await res.json();
   newFact.textContent = data.text;
}
let FactRelode = document.getElementById("newFactBtn").addEventListener('click', FactData);
document.getElementById("goBackBtn").addEventListener("click", () => {
   chrome.tabs.create({ url: 'chrome://newtab' });
   window.close();
});