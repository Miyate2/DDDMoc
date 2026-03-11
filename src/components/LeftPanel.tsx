import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { IFCElement } from '../types';

const ENTITIES = [
  { name: 'IFCWALL', count: 12 },
  { name: 'IFCDOOR', count: 8 },
  { name: 'IFCSLAB', count: 4 },
  { name: 'IFCSPACE', count: 5 },
];

function TreeNode({ node, onSelect, selectedNode, selectedElement }: any) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  
  const isExactlySelected = node.element ? selectedElement?.id === node.element.id : false;
  const isTargetSpatial = selectedNode && !node.element && selectedNode.name === node.name && selectedNode.type?.toUpperCase() === node.type?.toUpperCase();

  let bgClass = 'text-content-primary hover:bg-surface-panel border-transparent';
  if (isExactlySelected || isTargetSpatial) {
    bgClass = 'bg-state-selected text-content-brand font-medium border-border-focus-ring';
  }

  return (
    <div className="ml-4">
      <div 
        className={`flex items-center py-[6px] px-2 rounded cursor-pointer transition-colors mb-0.5 border ${bgClass}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node);
        }}
      >
        {hasChildren ? (
          <span onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }} className="mr-1 text-content-tertiary hover:text-content-secondary">
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        ) : <span className="w-5" />}
        <span className="text-[14px] truncate">{node.name}</span>
        {node.type && <span className="ml-2 text-[12px] text-content-tertiary font-mono truncate">({node.type})</span>}
      </div>
      {expanded && hasChildren && (
        <div>
          {node.children.map((child: any, i: number) => (
            <TreeNode key={child.id || i} node={child} onSelect={onSelect} selectedNode={selectedNode} selectedElement={selectedElement} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function LeftPanel({ 
  onNodeSelect, 
  selectedElement, selectedNode, elements
}: any) {
  const [tab, setTab] = useState<'spatial' | 'attributes'>('spatial');

  const spatialTree = useMemo(() => {
    if (!elements) return null;

    const tree = {
      name: 'BuildingA',
      type: 'IfcBuilding',
      id: 'building-a',
      children: [] as any[]
    };

    const storeyOrder = ['屋外', '屋内露出', '屋内隠蔽', '地中', '3F', '2F', '1F'];
    const storeys = Array.from(new Set(elements.map((e: IFCElement) => e.storey)))
      .sort((a: any, b: any) => {
        const indexA = storeyOrder.indexOf(a);
        const indexB = storeyOrder.indexOf(b);
        if (indexA !== -1 && indexB !== -1) return indexA - indexB;
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;
        return a.localeCompare(b);
      });
    storeys.forEach(storeyName => {
      const storeyNode = { name: storeyName, type: 'IfcBuildingStorey', id: `storey-${storeyName}`, children: [] as any[] };
      
      const spaces = elements.filter((e: IFCElement) => e.storey === storeyName && e.type === 'IFCSPACE');
      const nonSpaces = elements.filter((e: IFCElement) => e.storey === storeyName && e.type !== 'IFCSPACE');

      spaces.forEach((space: IFCElement) => {
        const spaceNode = { name: space.name, type: 'IfcSpace', id: space.id, element: space, children: [] as any[] };
        
        const spaceElements = nonSpaces.filter((e: IFCElement) => e.space === space.name);
        spaceElements.forEach((el: IFCElement) => {
          spaceNode.children.push({ name: el.name, type: el.type, id: el.id, element: el, children: [] });
        });
        
        storeyNode.children.push(spaceNode);
      });

      const unassigned = nonSpaces.filter((e: IFCElement) => !e.space);
      unassigned.forEach((el: IFCElement) => {
        storeyNode.children.push({ name: el.name, type: el.type, id: el.id, element: el, children: [] });
      });

      tree.children.push(storeyNode);
    });

    return tree;
  }, [elements]);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex border-b bg-surface-panel/50">
        <button 
          className={`flex-1 py-[10px] text-[14px] font-medium transition-colors ${tab === 'spatial' ? 'border-b-2 border-blue-600 text-content-brand bg-surface-base' : 'text-content-secondary hover:text-content-primary hover:bg-surface-panel'}`}
          onClick={() => setTab('spatial')}
        >
          空間
        </button>
        <button 
          className={`flex-1 py-[10px] text-[14px] font-medium transition-colors ${tab === 'attributes' ? 'border-b-2 border-blue-600 text-content-brand bg-surface-base' : 'text-content-secondary hover:text-content-primary hover:bg-surface-panel'}`}
          onClick={() => setTab('attributes')}
        >
          属性
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-sm">
        {tab === 'spatial' ? (
          <div className="-ml-4 mt-2">
            {spatialTree && <TreeNode node={spatialTree} onSelect={onNodeSelect} selectedNode={selectedNode} selectedElement={selectedElement} />}
          </div>
        ) : (
          <div className="mt-2">
            {selectedElement ? (
              <div className="space-y-4 px-1">
                <div>
                  <div className="flex items-center gap-1 font-bold text-content-primary mb-2 text-[14px]">
                    <ChevronDown size={14} /> 属性(アトリビュート)
                  </div>
                  <div className="border border-border-divider rounded-md overflow-hidden">
                    <table className="w-full text-[12px]">
                      <tbody className="divide-y divide-border-divider">
                        {[
                          { label: 'エンティティ', value: selectedElement.type },
                          { label: 'GUID', value: `1ETAp$jLX3cuJ8XvU7q${selectedElement.id}` },
                          { label: '名称', value: selectedElement.name },
                          { label: 'オブジェクトタイプ', value: selectedElement.type === 'IFCWALL' ? '外壁' : (selectedElement.type === 'IFCDOOR' ? '建具' : (selectedElement.type === 'IFCPIPESEGMENT' ? '配管' : (selectedElement.type === 'IFCDUCTSEGMENT' ? 'ダクト' : '-'))) },
                          { label: '用途系統', value: selectedElement.systemType || '-' },
                          { label: '設置環境', value: selectedElement.environment || '-' },
                          { label: '事前定義済タイプ', value: 'STANDARD' },
                        ].map((attr, i) => (
                          <tr key={i}>
                            <td className="w-2/5 py-[6px] px-2 bg-surface-panel text-content-secondary border-r border-border-divider font-medium">{attr.label}</td>
                            <td className="w-3/5 py-[6px] px-2 text-content-primary font-mono break-all">{attr.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-content-primary mb-2 text-[14px]">
                    <ChevronDown size={14} /> 基本情報
                  </div>
                  <div className="border border-border-divider rounded-md overflow-hidden">
                    <table className="w-full text-[12px]">
                      <tbody className="divide-y divide-border-divider">
                        {[
                          { label: '名称', value: selectedElement.type === 'IFCWALL' ? '外壁' : (selectedElement.type === 'IFCDOOR' ? '建具' : (selectedElement.type === 'IFCPIPESEGMENT' ? '配管' : (selectedElement.type === 'IFCDUCTSEGMENT' ? 'ダクト' : '-'))) },
                          { label: '材質', value: selectedElement.material || (selectedElement.type === 'IFCWALL' ? 'サイディング' : (selectedElement.type === 'IFCDOOR' ? '木製' : '-')) },
                          { label: '接合方式', value: selectedElement.jointType || '-' },
                          { label: '防火性能', value: selectedElement.hasFireRating ? 'あり' : 'なし' },
                        ].map((prop, i) => (
                          <tr key={i}>
                            <td className="w-2/5 py-[6px] px-2 bg-surface-panel text-content-secondary border-r border-border-divider font-medium">{prop.label}</td>
                            <td className="w-3/5 py-[6px] px-2 text-content-primary break-all">{prop.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-[14px] text-content-tertiary text-center mt-10">
                モデルの要素をクリックして選択してください
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
