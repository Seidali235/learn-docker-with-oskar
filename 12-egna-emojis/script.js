 async function loadAndReplaceEmojis() 
try 
const response = = await fetch('/emojis.json');
const emojis = await response.json();

const replaceText = (node) => 
if (node.nodeType === Node.TEXT_NODE) 
let text = node.nodeValue;
if (text.includes('skriver'
`—
span.style.animation = 'slide-up 0.5s ease-out';
}
for (const [key, path] of Object.entries(emojis)) 
const regex = new RegExp(:${key}:, 'g');
if (regex.test(text)) 
const span = document.createElement('span');
span.innerHTML = text.replace(regex, <img src="${path}" alt="${key}" style="height: 20px; vertical-align: middle;">);
node.parentNode.replaceChild(span, node);
return;
span.style.animation = 'slide-up 0.5s ease-out';


 else {
node.childNodes.forEach(replaceText);
}
;

replaceText(document.body);
 catch (error) {
console.error('Error loading emojis:', error);
}

const observer = new MutationObserver(() => loadAndReplaceEmojis());
observer.observe(document.body, { childList: true, subtree: true });

loadAndReplaceEmojis();
:console.log(`script running`)