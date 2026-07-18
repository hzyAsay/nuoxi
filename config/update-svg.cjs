const fs = require('fs');
let content = fs.readFileSync('src/assets/map.svg', 'utf8');

// We want to fill the map with a dark earthy color, and give it a golden stroke.
// Replace fill="none" with fill="#231A11"
// Replace stroke="#747569" with stroke="#d8b45a"
// Actually, let's see if the <g> or <svg> has styling.

let newContent = content.replace(/fill="none"/g, 'fill="#1C140D"');
newContent = newContent.replace(/stroke="#[0-9a-fA-F]+"/g, 'stroke="#5A4731"');
newContent = newContent.replace(/stroke-width="1"/g, 'stroke-width="0.5"');

fs.writeFileSync('src/assets/map.svg', newContent);
console.log('SVG updated successfully.');
