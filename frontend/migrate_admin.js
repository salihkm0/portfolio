const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../frontend/src/admin');
const destDir = path.join(__dirname, 'src/app/admin');

// Ensure destination exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Helper to replace React Router with Next.js Router
function transformCode(code, componentName) {
  let newCode = `"use client";\n\n` + code;
  
  // Replace react-router-dom imports
  newCode = newCode.replace(/import\s+{([^}]+)}\s+from\s+['"]react-router-dom['"];?/g, (match, imports) => {
    let nextImports = [];
    if (imports.includes('useNavigate')) nextImports.push('useRouter');
    if (imports.includes('Link') || imports.includes('NavLink')) return `import Link from 'next/link';\nimport { useRouter, usePathname } from 'next/navigation';`;
    return `import { useRouter } from 'next/navigation';`;
  });

  // Replace useNavigate with useRouter
  newCode = newCode.replace(/const\s+navigate\s*=\s*useNavigate\(\);/g, 'const router = useRouter();');
  newCode = newCode.replace(/navigate\(/g, 'router.push(');

  // Layout specific fixes
  if (componentName === 'AdminLayout') {
    newCode = newCode.replace(/<Outlet\s*\/>/g, '{children}');
    newCode = newCode.replace(/const\s+AdminLayout\s*=\s*\(\)\s*=>/g, 'const AdminLayout = ({ children }: { children: React.ReactNode }) =>');
    newCode = newCode.replace(/useLocation/g, 'usePathname');
    newCode = newCode.replace(/const\s+location\s*=\s*useLocation\(\);/g, 'const pathname = usePathname();');
    newCode = newCode.replace(/location\.pathname/g, 'pathname');
    newCode = newCode.replace(/<NavLink([^>]*)to=/g, '<Link$1href=');
    newCode = newCode.replace(/<\/NavLink>/g, '</Link>');
  }

  // Export default page function
  if (componentName !== 'AdminLayout') {
    newCode = newCode.replace(/export\s+default\s+[a-zA-Z0-9_]+;/g, '');
    newCode += `\nexport default function Page() { return <${componentName} />; }\n`;
  }

  return newCode;
}

const filesMap = {
  'AdminLayout.jsx': 'layout.tsx',
  'Dashboard.jsx': 'page.tsx',
  'Login.jsx': 'login/page.tsx',
  'ManageProjects.jsx': 'projects/page.tsx',
  'ManageServices.jsx': 'services/page.tsx',
  'ManageClients.jsx': 'clients/page.tsx',
  'ManageExperience.jsx': 'experience/page.tsx',
  'ManageSkills.jsx': 'skills/page.tsx'
};

Object.entries(filesMap).forEach(([srcFile, destRelativePath]) => {
  const fullSrc = path.join(srcDir, srcFile);
  const fullDest = path.join(destDir, destRelativePath);
  
  if (fs.existsSync(fullSrc)) {
    const code = fs.readFileSync(fullSrc, 'utf8');
    const compName = srcFile.replace('.jsx', '');
    const transformed = transformCode(code, compName);
    
    fs.mkdirSync(path.dirname(fullDest), { recursive: true });
    fs.writeFileSync(fullDest, transformed);
    console.log(`Migrated ${srcFile} to ${destRelativePath}`);
  }
});
