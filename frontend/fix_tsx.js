const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/app/admin');

function traverse(dir) {
  fs.readdirSync(dir).forEach(file => {
    let fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Fix textarea rows="3" -> rows={3}
      let newContent = content.replace(/rows="(\d+)"/g, 'rows={$1}');
      
      if (newContent !== content) {
        fs.writeFileSync(fullPath, newContent);
        console.log(`Fixed textarea rows in ${fullPath}`);
      }
    }
  });
}

traverse(dir);
console.log('Done.');
