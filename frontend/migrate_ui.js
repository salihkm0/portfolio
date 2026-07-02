const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../frontend/src/components');
const destDir = path.join(__dirname, 'src/components');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

fs.readdirSync(srcDir).forEach(file => {
  if (file.endsWith('.jsx')) {
    let code = fs.readFileSync(path.join(srcDir, file), 'utf8');
    
    // 1. Add "use client"
    let newCode = `"use client";\n\n` + code;
    
    // 2. Refactor SEO data fetching components
    if (['Projects.jsx', 'Services.jsx', 'Clients.jsx', 'Skills.jsx', 'Experience.jsx'].includes(file)) {
      const compName = file.replace('.jsx', '');
      
      // Replace component definition to accept props
      newCode = newCode.replace(`const ${compName} = () => {`, `const ${compName} = ({ data = [] }: { data: any[] }) => {`);
      
      // Replace useState([]) with useState(data)
      newCode = newCode.replace(/const\s+\[([a-z]+),\s+set[A-Z][a-z]+\]\s*=\s*useState\(\[\]\);/g, 'const [$1, set$2] = useState(data);');
      
      // Remove useEffect fetch blocks
      newCode = newCode.replace(/useEffect\(\(\)\s*=>\s*{[\s\S]*?fetch[A-Z][a-zA-Z]+\(\);[\s\S]*?},\s*\[\]\);/g, '');
      
      // Remove loading state definition
      newCode = newCode.replace(/const\s+\[loading,\s+setLoading\]\s*=\s*useState\(true\);/g, 'const loading = false;');
    }
    
    // Fix href="#" which Next.js doesn't like sometimes, or anchor tags
    newCode = newCode.replace(/href="#"/g, 'href="#!"');
    
    fs.writeFileSync(path.join(destDir, file.replace('.jsx', '.tsx')), newCode);
    console.log(`Migrated ${file}`);
  }
});
