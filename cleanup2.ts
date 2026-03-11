import fs from 'fs';

const files = [
  'src/App.tsx',
  'src/components/LeftPanel.tsx',
  'src/components/RightPanel.tsx',
  'src/components/Viewer.tsx',
  'src/components/BottomPanel.tsx',
  'src/components/ResultModal.tsx'
];

const replacements = [
  [/bg-gray-100/g, 'bg-surface-panel'],
  [/bg-gray-200/g, 'bg-border-divider'],
  [/bg-gray-300/g, 'bg-content-disabled'],
  [/bg-gray-50/g, 'bg-surface-panel'],
  [/bg-gray-900\/60/g, 'bg-content-primary/60'],
  [/text-gray-900/g, 'text-content-primary'],
  [/text-gray-800/g, 'text-content-primary'],
  [/text-gray-700/g, 'text-content-primary'],
  [/text-gray-600/g, 'text-content-secondary'],
  [/text-gray-500/g, 'text-content-secondary'],
  [/text-gray-400/g, 'text-content-tertiary'],
  [/text-gray-300/g, 'text-content-disabled'],
  [/border-gray-200/g, 'border-border-divider'],
  [/border-gray-100/g, 'border-border-divider'],
  [/border-gray-300/g, 'border-border-default'],
  [/divide-gray-200/g, 'divide-border-divider'],
  [/bg-blue-600/g, 'bg-action-primary'],
  [/text-blue-600/g, 'text-content-brand'],
  [/text-blue-700/g, 'text-content-brand'],
  [/bg-blue-50/g, 'bg-state-selected'],
  [/text-white/g, 'text-content-on-primary'],
  [/bg-white/g, 'bg-surface-base'],
  [/hover:bg-gray-50/g, 'hover:bg-state-hover'],
  [/hover:bg-gray-100/g, 'hover:bg-state-hover'],
  [/hover:bg-blue-700/g, 'hover:bg-sys-primary'],
  [/hover:text-gray-700/g, 'hover:text-content-primary'],
  [/hover:text-gray-600/g, 'hover:text-content-primary'],
  [/text-green-600/g, 'text-[#24A148]'],
  [/text-green-700/g, 'text-[#24A148]'],
  [/bg-green-50/g, 'bg-[#DEFBE6]'],
  [/text-red-600/g, 'text-[#DA1E28]'],
  [/text-red-700/g, 'text-[#DA1E28]'],
  [/bg-red-50/g, 'bg-[#FFF1F1]'],
  [/text-sm/g, 'text-[14px]'],
  [/text-xs/g, 'text-[12px]'],
  [/text-base/g, 'text-[16px]'],
  [/text-lg/g, 'text-[20px]'],
  [/text-xl/g, 'text-[24px]'],
  [/p-4/g, 'p-md'],
  [/p-2/g, 'p-sm'],
  [/p-3/g, 'p-base'],
  [/p-5/g, 'p-lg'],
  [/p-6/g, 'p-xl'],
  [/px-4/g, 'px-md'],
  [/py-2/g, 'py-sm'],
  [/px-3/g, 'px-base'],
  [/py-1.5/g, 'py-[6px]'],
  [/px-6/g, 'px-lg'],
  [/py-3/g, 'py-base'],
  [/gap-2/g, 'gap-sm'],
  [/gap-3/g, 'gap-base'],
  [/gap-4/g, 'gap-md'],
  [/gap-6/g, 'gap-lg'],
  [/rounded-md/g, 'rounded-md'],
  [/rounded-lg/g, 'rounded-lg'],
  [/rounded-full/g, 'rounded-round'],
  [/rounded-2xl/g, 'rounded-lg'],
  [/rounded-xl/g, 'rounded-lg'],
  [/shadow-sm/g, 'shadow-sm'],
  [/shadow-md/g, 'shadow-md'],
  [/shadow-lg/g, 'shadow-lg'],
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
