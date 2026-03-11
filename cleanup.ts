import fs from 'fs';

const files = [
  'src/App.tsx',
  'src/components/LeftPanel.tsx',
  'src/components/RightPanel.tsx',
  'src/components/Viewer.tsx'
];

const replacements = [
  [/bg-\[\#DEFBE6\]0/g, 'bg-[#24A148]'],
  [/bg-\[\#FFF1F1\]0/g, 'bg-[#DA1E28]'],
  [/py-sm\.5/g, 'py-[10px]'],
  [/px-5/g, 'px-[20px]'],
  [/text-\[\#DA1E28\]0/g, 'text-[#DA1E28]'],
  [/text-\[\#24A148\]0/g, 'text-[#24A148]'],
  [/text-\[12px\] font-bold/g, 'text-[12px] font-bold'],
  [/text-\[14px\] font-bold/g, 'text-[14px] font-bold'],
  [/text-\[16px\] font-bold/g, 'text-[16px] font-bold'],
  [/text-\[20px\] font-bold/g, 'text-[20px] font-bold'],
  [/text-\[24px\] font-bold/g, 'text-[24px] font-bold'],
  [/text-\[12px\] font-medium/g, 'text-[12px] font-medium'],
  [/text-\[14px\] font-medium/g, 'text-[14px] font-medium'],
  [/text-\[16px\] font-medium/g, 'text-[16px] font-medium'],
  [/text-\[20px\] font-medium/g, 'text-[20px] font-medium'],
  [/text-\[24px\] font-medium/g, 'text-[24px] font-medium'],
  [/font-mono/g, 'font-mono'],
  [/font-sans/g, 'font-sans'],
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    replacements.forEach(([regex, replacement]) => {
      content = content.replace(regex, replacement);
    });
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});
