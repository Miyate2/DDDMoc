import { useState } from 'react';
import { Upload, Layers, Minus, Filter, Eye, ChevronDown, X } from 'lucide-react';
import Viewer from './components/Viewer';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import BottomPanel from './components/BottomPanel';
import { IFCElement, CheckResult } from './types';

const MOCK_ELEMENTS: IFCElement[] = [
  // 1F
  { id: 1001, type: 'IFCSLAB', name: '1F Floor', storey: '1F', hasFireRating: true, position: [0, -0.1, 0], scale: [10, 0.2, 10] },
  { id: 1002, type: 'IFCSPACE', name: '1F 事務室', storey: '1F', hasFireRating: true, position: [0, 1.5, 0], scale: [10.2, 3.0, 10.2] },
  { id: 1003, type: 'IFCWALL', name: 'W-101', storey: '1F', space: '1F 事務室', hasFireRating: true, position: [0, 1.4, -4.9], scale: [10, 2.8, 0.2] },
  { id: 1004, type: 'IFCWALL', name: 'W-102', storey: '1F', space: '1F 事務室', hasFireRating: true, position: [-4.9, 1.4, 0], scale: [0.2, 2.8, 10] },
  { id: 1005, type: 'IFCWALL', name: 'W-103', storey: '1F', space: '1F 事務室', hasFireRating: true, position: [4.9, 1.4, 0], scale: [0.2, 2.8, 10] },
  { id: 1007, type: 'IFCWALL', name: 'W-104 (Inner)', storey: '1F', space: '1F 事務室', hasFireRating: true, position: [0, 1.4, 0], scale: [4, 2.8, 0.2] },
  { id: 1006, type: 'IFCDOOR', name: 'D-101', storey: '1F', space: '1F 事務室', hasFireRating: false, position: [0, 1, 4.9], scale: [1.5, 2, 0.25] },
  { id: 1008, type: 'IFCDOOR', name: 'D-102 (Inner)', storey: '1F', space: '1F 事務室', hasFireRating: true, position: [-1, 1, 0], scale: [1.2, 2, 0.3] },
  
  // 2F
  { id: 2001, type: 'IFCSLAB', name: '2F Floor', storey: '2F', hasFireRating: true, position: [0, 2.9, 0], scale: [10, 0.2, 10] },
  { id: 2002, type: 'IFCSPACE', name: '2F 会議室', storey: '2F', hasFireRating: true, position: [0, 4.5, 0], scale: [10.2, 3.0, 10.2] },
  { id: 2003, type: 'IFCWALL', name: 'W-201', storey: '2F', space: '2F 会議室', hasFireRating: true, position: [0, 4.4, -4.9], scale: [10, 2.8, 0.2] },
  { id: 2004, type: 'IFCWALL', name: 'W-202', storey: '2F', space: '2F 会議室', hasFireRating: true, position: [-4.9, 4.4, 0], scale: [0.2, 2.8, 10] },
  { id: 2005, type: 'IFCWALL', name: 'W-203', storey: '2F', space: '2F 会議室', hasFireRating: true, position: [4.9, 4.4, 0], scale: [0.2, 2.8, 10] },
  { id: 2007, type: 'IFCWALL', name: 'W-204 (Inner)', storey: '2F', space: '2F 会議室', hasFireRating: true, position: [-2, 4.4, -2], scale: [0.2, 2.8, 4] },
  { id: 2006, type: 'IFCDOOR', name: 'D-201', storey: '2F', space: '2F 会議室', hasFireRating: true, position: [0, 4, 4.9], scale: [1.5, 2, 0.25] },
  { id: 2008, type: 'IFCDOOR', name: 'D-202 (Inner)', storey: '2F', space: '2F 会議室', hasFireRating: false, position: [-2, 4, -1], scale: [0.3, 2, 1.2] },

  // 3F
  { id: 3001, type: 'IFCSLAB', name: '3F Floor', storey: '3F', hasFireRating: true, position: [0, 5.9, 0], scale: [10, 0.2, 10] },
  { id: 3002, type: 'IFCSLAB', name: 'Roof', storey: '3F', hasFireRating: true, position: [0, 8.9, 0], scale: [10, 0.2, 10] },
  
  // 3F Spaces (Slightly larger than the walls they contain)
  { id: 3101, type: 'IFCSPACE', name: '延焼区画A', storey: '3F', hasFireRating: true, position: [-2.5, 7.5, -1.5], scale: [5.2, 3.0, 7.2] },
  { id: 3102, type: 'IFCSPACE', name: '延焼区画B', storey: '3F', hasFireRating: true, position: [2.5, 7.5, -1.5], scale: [5.2, 3.0, 7.2] },
  { id: 3103, type: 'IFCSPACE', name: '廊下', storey: '3F', hasFireRating: true, position: [0, 7.5, 3.5], scale: [10.2, 3.0, 3.2] },

  // 3F Exterior Walls
  { id: 3201, type: 'IFCWALL', name: 'W-301', storey: '3F', space: '延焼区画A', hasFireRating: true, position: [0, 7.4, -4.9], scale: [10, 2.8, 0.2] },
  { id: 3202, type: 'IFCWALL', name: 'W-302', storey: '3F', space: '延焼区画A', hasFireRating: true, position: [-4.9, 7.4, 0], scale: [0.2, 2.8, 10] },
  { id: 3203, type: 'IFCWALL', name: 'W-303', storey: '3F', space: '延焼区画B', hasFireRating: true, position: [4.9, 7.4, 0], scale: [0.2, 2.8, 10] },
  
  // 3F Interior Walls (Boundaries)
  { id: 3204, type: 'IFCWALL', name: 'W-304', storey: '3F', space: '延焼区画A', hasFireRating: true, position: [0, 7.4, -1.5], scale: [0.2, 2.8, 7] },
  { id: 3205, type: 'IFCWALL', name: 'W-305', storey: '3F', space: '廊下', hasFireRating: true, position: [0, 7.4, 2], scale: [10, 2.8, 0.2] },
  
  // 3F Interior Walls (Inside Rooms)
  { id: 3206, type: 'IFCWALL', name: 'W-306 (Inner A)', storey: '3F', space: '延焼区画A', hasFireRating: true, position: [-2.5, 7.4, -2], scale: [3, 2.8, 0.2] },
  { id: 3207, type: 'IFCWALL', name: 'W-307 (Inner B)', storey: '3F', space: '延焼区画B', hasFireRating: true, position: [2.5, 7.4, -2], scale: [3, 2.8, 0.2] },

  // 3F Doors
  { id: 2041, type: 'IFCDOOR', name: 'D-003', storey: '3F', space: '延焼区画A', hasFireRating: false, position: [-2, 7, 2], scale: [1.2, 2, 0.3] },
  { id: 2055, type: 'IFCDOOR', name: 'D-004 (Inner A)', storey: '3F', space: '延焼区画A', hasFireRating: true, position: [-1.5, 7, -2], scale: [1.2, 2, 0.3] },
  { id: 2089, type: 'IFCDOOR', name: 'D-007', storey: '3F', space: '延焼区画A', hasFireRating: false, position: [0, 7, -1.5], scale: [0.3, 2, 1.2] },
  { id: 2101, type: 'IFCDOOR', name: 'D-009', storey: '3F', space: '延焼区画B', hasFireRating: true, position: [2, 7, 2], scale: [1.2, 2, 0.3] },
  { id: 2134, type: 'IFCDOOR', name: 'D-011 (Inner B)', storey: '3F', space: '延焼区画B', hasFireRating: false, position: [1.5, 7, -2], scale: [1.2, 2, 0.3] },
  { id: 2140, type: 'IFCDOOR', name: 'D-012', storey: '3F', space: '廊下', hasFireRating: true, position: [0, 7, 4.9], scale: [1.5, 2, 0.3] },
];

const MOCK_MEP_ELEMENTS: IFCElement[] = [
  // --- 地中 (Y = -2) ---
  { id: 4001, type: 'IFCPIPESEGMENT', name: '給水管(主管)', storey: '地中', hasFireRating: false, position: [0, -2, 0], scale: [0.3, 10, 0.3], rotation: [0, 0, Math.PI/2], environment: '地中', systemType: '給水', material: '塩ビ（VP/VU）', jointType: '接着' },
  { id: 4002, type: 'IFCPIPESEGMENT', name: '排水管(主管)', storey: '地中', hasFireRating: false, position: [0, -2.5, 1.5], scale: [0.4, 10, 0.4], rotation: [0, 0, Math.PI/2], environment: '地中', systemType: '排水', material: '塩ビ（VP/VU）', jointType: '接着' },
  { id: 4003, type: 'IFCPIPESEGMENT', name: '冷媒管(主管)', storey: '地中', hasFireRating: false, position: [0, -1.5, -1.5], scale: [0.15, 10, 0.15], rotation: [0, 0, Math.PI/2], environment: '地中', systemType: '冷媒', material: '銅管', jointType: '溶接' },
  
  // --- 立管 (Y = -2 〜 6) ---
  { id: 4101, type: 'IFCPIPESEGMENT', name: '給水管(立管)', storey: '屋内隠蔽', hasFireRating: false, position: [-4, 2, 0], scale: [0.2, 8, 0.2], rotation: [0, 0, 0], environment: '屋内隠蔽', systemType: '給水', material: '塩ビ（VP/VU）', jointType: '接着' },
  { id: 4102, type: 'IFCPIPESEGMENT', name: '排水管(立管)', storey: '屋内隠蔽', hasFireRating: false, position: [-4, 1.75, 1.5], scale: [0.3, 8.5, 0.3], rotation: [0, 0, 0], environment: '屋内隠蔽', systemType: '排水', material: '塩ビ（VP/VU）', jointType: '接着' },

  // --- 屋内隠蔽 (Y = 3.5) ---
  { id: 5001, type: 'IFCDUCTSEGMENT', name: '給気ダクト(主管)', storey: '屋内隠蔽', hasFireRating: false, position: [0, 3.5, 0], scale: [10, 0.4, 0.8], rotation: [0, 0, 0], environment: '屋内隠蔽', systemType: '給気', material: '亜鉛鉄板', jointType: 'フランジ' },
  { id: 5002, type: 'IFCPIPESEGMENT', name: '冷温水管(主管)', storey: '屋内隠蔽', hasFireRating: false, position: [0, 3.2, -1], scale: [0.2, 10, 0.2], rotation: [0, 0, Math.PI/2], environment: '屋内隠蔽', systemType: '冷温水', material: '鋼管', jointType: '溶接' },
  { id: 5003, type: 'IFCPIPESEGMENT', name: '消火管(主管)', storey: '屋内隠蔽', hasFireRating: false, position: [0, 3.8, 1], scale: [0.15, 10, 0.15], rotation: [0, 0, Math.PI/2], environment: '屋内隠蔽', systemType: '消火', material: '鋼管', jointType: 'ねじ込み' },
  { id: 5004, type: 'IFCDUCTSEGMENT', name: '給気ダクト(枝管)', storey: '屋内隠蔽', hasFireRating: false, position: [2, 3.5, 2], scale: [0.5, 0.3, 4], rotation: [0, 0, 0], environment: '屋内隠蔽', systemType: '給気', material: '亜鉛鉄板', jointType: 'フランジ' },

  // --- 屋内露出 (Y = 1.5) ---
  { id: 6001, type: 'IFCDUCTSEGMENT', name: '還気ダクト', storey: '屋内露出', hasFireRating: false, position: [0, 1.5, 3], scale: [8, 0.3, 0.6], rotation: [0, 0, 0], environment: '屋内露出', systemType: '還気', material: '亜鉛鉄板', jointType: 'フランジ' },
  { id: 6002, type: 'IFCPIPESEGMENT', name: '給水管(枝管)', storey: '屋内露出', hasFireRating: false, position: [-2, 1.5, 0], scale: [0.1, 4, 0.1], rotation: [0, 0, Math.PI/2], environment: '屋内露出', systemType: '給水', material: '塩ビ（VP/VU）', jointType: '接着' },
  { id: 6003, type: 'IFCPIPESEGMENT', name: '給湯管(枝管)', storey: '屋内露出', hasFireRating: false, position: [-2, 1.3, 0.5], scale: [0.1, 4, 0.1], rotation: [0, 0, Math.PI/2], environment: '屋内露出', systemType: '給湯', material: '銅管', jointType: '溶接' },
  { id: 6004, type: 'IFCDUCTSEGMENT', name: '給気ダクト(立下り)', storey: '屋内露出', hasFireRating: false, position: [2, 2.5, 4], scale: [0.5, 2, 0.3], rotation: [0, 0, 0], environment: '屋内露出', systemType: '給気', material: '亜鉛鉄板', jointType: 'フランジ' },

  // --- 屋外 (Y = 6) ---
  { id: 7001, type: 'IFCDUCTSEGMENT', name: '排気ダクト', storey: '屋外', hasFireRating: false, position: [0, 6, -2], scale: [6, 0.5, 0.5], rotation: [0, 0, 0], environment: '屋外', systemType: '排気', material: 'ステンレス', jointType: 'フランジ' },
  { id: 7002, type: 'IFCPIPESEGMENT', name: '給水管(屋上)', storey: '屋外', hasFireRating: false, position: [-2.5, 6, 0], scale: [0.2, 3, 0.2], rotation: [0, 0, Math.PI/2], environment: '屋外', systemType: '給水', material: 'ステンレス', jointType: '溶接' },
  { id: 7003, type: 'IFCPIPESEGMENT', name: '排水管(通気)', storey: '屋外', hasFireRating: false, position: [-4, 6.5, 1.5], scale: [0.3, 1, 0.3], rotation: [0, 0, 0], environment: '屋外', systemType: '排水', material: '塩ビ（VP/VU）', jointType: '接着' },
];

export default function App() {
  const [modelType, setModelType] = useState<'architecture' | 'mep'>('mep');
  const [isLoaded, setIsLoaded] = useState(true);
  const [targetEntity, setTargetEntity] = useState<string | null>(null);
  const [targetSpatial, setTargetSpatial] = useState<string | null>(null);
  const [requires, setRequires] = useState<any[]>([]);
  const [checkName, setCheckName] = useState<string>('');
  const [selectedElement, setSelectedElement] = useState<IFCElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [targetScope, setTargetScope] = useState<'self' | 'children' | 'parent' | 'category'>('self');
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);

  const currentElements = modelType === 'architecture' ? MOCK_ELEMENTS : MOCK_MEP_ELEMENTS;

  const handleNodeSelect = (node: any) => {
    setSelectedNode(node);
    if (node.element) {
      setSelectedElement(node.element);
    } else {
      setSelectedElement(null);
    }
    
    if (node.isCategory) {
      setTargetScope('category');
    } else if (node.type === 'IfcBuildingStorey' || node.type === 'IfcBuilding' || node.type === 'IfcSpace' || node.type === 'IFCSPACE') {
      setTargetScope('children');
    } else {
      setTargetScope('self');
    }
  };

  const handleElementSelect = (el: IFCElement | null) => {
    setSelectedElement(el);
    if (el) {
      setSelectedNode({ name: el.name, type: el.type, element: el });
      setTargetScope('self');
    } else {
      setSelectedNode(null);
    }
  };

  const getTargetElements = () => {
    if (!selectedNode && !selectedElement) return [];

    let filteredElements: IFCElement[] = [];

    const createMockElement = (type: string, name: string, storey: string = ''): IFCElement => ({
      id: `${type.toLowerCase()}-${name}`,
      type: type.toUpperCase(),
      name: name,
      storey: storey || name,
      hasFireRating: false,
      position: [0, 0, 0],
      scale: [0, 0, 0]
    });

    if (targetScope === 'self') {
      if (selectedElement) {
        filteredElements = [selectedElement];
      } else if (selectedNode) {
        if (selectedNode.type === 'IfcBuildingStorey' || selectedNode.type === 'IfcBuilding') {
          filteredElements = [createMockElement(selectedNode.type, selectedNode.name, selectedNode.type === 'IfcBuildingStorey' ? selectedNode.name : '')];
        } else {
          const el = currentElements.find(e => e.name === selectedNode.name && e.type.toUpperCase() === selectedNode.type.toUpperCase());
          if (el) filteredElements = [el];
        }
      }
    } else if (targetScope === 'children') {
      if (selectedNode?.type === 'IfcBuildingStorey') {
        filteredElements = currentElements.filter(e => e.storey === selectedNode.name);
      } else if (selectedNode?.type === 'IfcSpace' || selectedNode?.type === 'IFCSPACE') {
        filteredElements = currentElements.filter(e => e.space === selectedNode.name || (e.storey === selectedNode.storey && e.space?.startsWith(selectedNode.name)));
      } else if (selectedNode?.type === 'IfcBuilding') {
        filteredElements = currentElements;
      } else if (selectedElement) {
        filteredElements = [];
      }
    } else if (targetScope === 'parent') {
      const parents: IFCElement[] = [];
      
      if (selectedElement) {
        if (selectedElement.space) {
          const parentSpace = currentElements.find(e => e.type === 'IFCSPACE' && e.name === selectedElement.space);
          if (parentSpace) parents.push(parentSpace);
        }
        if (selectedElement.storey) {
          parents.push(createMockElement('IfcBuildingStorey', selectedElement.storey));
        }
        parents.push(createMockElement('IfcBuilding', 'BuildingA'));
        filteredElements = parents;
      } else if (selectedNode) {
        if (selectedNode.type === 'IfcSpace' || selectedNode.type === 'IFCSPACE') {
          const storeyName = selectedNode.storey || selectedNode.element?.storey;
          if (storeyName) {
            parents.push(createMockElement('IfcBuildingStorey', storeyName));
          }
          parents.push(createMockElement('IfcBuilding', 'BuildingA'));
        } else if (selectedNode.type === 'IfcBuildingStorey') {
          parents.push(createMockElement('IfcBuilding', 'BuildingA'));
        }
        filteredElements = parents;
      }
    } else if (targetScope === 'category') {
      const type = selectedElement ? selectedElement.type : (selectedNode ? selectedNode.type.toUpperCase() : null);
      if (type) {
        filteredElements = currentElements.filter(e => e.type === type);
      }
    }

    return Array.from(new Set(filteredElements));
  };

  const handleRunCheck = () => {
    const filteredElements = getTargetElements();
    if (filteredElements.length === 0) {
      alert('チェック対象の要素がありません。');
      return;
    }

    const isExploreMode = requires.length === 0;

    const items = filteredElements.map(el => {
      let ok = true;
      let reason = '-';

      if (!isExploreMode) {
        for (const req of requires) {
          let actualValue: any = null;

          if (req.type === 'property') {
            if (req.baseName === '防火性能') actualValue = el.hasFireRating ? 'あり' : 'なし';
            if (req.baseName === '接合方式') actualValue = el.jointType;
          } else if (req.type === 'attribute') {
            if (req.baseName === '用途系統') actualValue = el.systemType;
          } else if (req.type === 'material') {
            if (req.baseName === '材質') actualValue = el.material;
          }

          const isMatch = req.expectedValue ? actualValue === req.expectedValue : !!actualValue;
          
          if (req.cardinality === 'required' && !isMatch) {
            ok = false;
            reason = `${req.baseName} が ${req.expectedValue || '設定'} されていません (現在: ${actualValue || '未設定'})`;
            break;
          } else if (req.cardinality === 'prohibited' && isMatch) {
            ok = false;
            reason = `${req.baseName} に ${req.expectedValue || '値'} が設定されています`;
            break;
          }
        }
      }

      return {
        ...el,
        ok,
        reason
      };
    });

    const okCount = items.filter(i => i.ok).length;
    const ngCount = items.length - okCount;

    setCheckResult({
      total: items.length,
      ok: okCount,
      ng: ngCount,
      items,
      isExploreMode
    } as any);
  };

  return (
    <div className="flex flex-col h-screen bg-surface-panel font-sans text-content-primary overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-lg py-base bg-surface-base border-b border-border-divider shadow-sm z-30">
        <div className="flex items-center gap-base">
          <div className="w-8 h-8 bg-action-primary rounded-lg flex items-center justify-center text-content-on-primary font-bold shadow-sm">
            ✓
          </div>
          <div className="font-bold text-[24px] tracking-tight text-content-primary">IFC Check Tool</div>
        </div>
        {isLoaded ? (
          <div className="flex items-center gap-md">
            <div className="flex bg-surface-panel p-1 rounded-lg">
              <button 
                className={`px-base py-[6px] text-[14px] font-medium rounded-md transition-colors ${modelType === 'architecture' ? 'bg-surface-base shadow-sm text-content-brand' : 'text-content-secondary hover:text-content-primary'}`}
                onClick={() => { setModelType('architecture'); setCheckResult(null); setSelectedElement(null); setSelectedNode(null); }}
              >
                建築モデル
              </button>
              <button 
                className={`px-base py-[6px] text-[14px] font-medium rounded-md transition-colors ${modelType === 'mep' ? 'bg-surface-base shadow-sm text-content-brand' : 'text-content-secondary hover:text-content-primary'}`}
                onClick={() => { setModelType('mep'); setCheckResult(null); setSelectedElement(null); setSelectedNode(null); }}
              >
                設備モデル
              </button>
            </div>
            <div className="flex items-center gap-sm bg-surface-panel border border-border-divider px-md py-[6px] rounded-round shadow-inner">
              <div className="w-2 h-2 rounded-round bg-[#24A148]"></div>
              <span className="text-[14px] font-medium text-content-primary">{modelType === 'architecture' ? 'sample_building.ifc' : 'sample_mep.ifc'}</span>
            </div>
            <button 
              className="px-md py-sm text-[14px] border border-border-default rounded-md font-medium text-content-primary bg-surface-base hover:bg-surface-panel transition-colors shadow-sm"
              onClick={() => {
                setIsLoaded(false);
                setCheckResult(null);
                setSelectedElement(null);
                setSelectedNode(null);
                setTargetEntity(null);
                setTargetSpatial(null);
              }}
            >
              別ファイルを開く
            </button>
          </div>
        ) : (
          <button 
            className="px-[20px] py-[10px] text-[14px] bg-action-primary text-content-on-primary rounded-md font-medium hover:bg-sys-primary transition-all flex items-center gap-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            onClick={() => setIsLoaded(true)}
          >
            <Upload size={18} /> IFCファイルを開く
          </button>
        )}
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Panel */}
        <div className="w-72 bg-surface-base border-r border-border-divider flex flex-col relative z-20 shadow-[4px_0_15px_-3px_rgba(0,0,0,0.02)]">
          {!isLoaded && (
            <div className="absolute inset-0 bg-surface-base/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-xl text-center text-content-secondary">
              <div className="w-16 h-16 bg-surface-panel rounded-round flex items-center justify-center mb-4 border border-border-divider shadow-sm">
                <Upload size={28} className="text-content-tertiary" />
              </div>
              <p className="text-[16px] font-bold text-content-primary mb-2">IFCファイルを開いてください</p>
              <p className="text-[12px] text-content-secondary leading-relaxed">ここにファイルをドロップすることもできます</p>
            </div>
          )}
          <LeftPanel 
            onNodeSelect={handleNodeSelect}
            selectedElement={selectedElement}
            selectedNode={selectedNode}
            elements={currentElements}
          />
        </div>

        {/* Center Panel */}
        <div className="flex-1 bg-surface-panel flex flex-col relative z-10">
          {!isLoaded ? (
            <div className="absolute inset-0 flex items-center justify-center text-content-tertiary bg-surface-panel/50">
              <div className="text-center max-w-sm">
                <div className="w-40 h-40 border-2 border-dashed border-border-default rounded-lg flex items-center justify-center mx-auto mb-6 bg-surface-base shadow-sm">
                  <span className="text-content-disabled font-bold text-3xl tracking-widest">3D</span>
                </div>
                <p className="text-content-secondary font-medium">IFCモデルがここに表示されます</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 relative bg-gradient-to-b from-gray-100 to-gray-200">
                <div className="absolute top-md left-4 bg-surface-base/90 backdrop-blur-md px-md py-sm rounded-lg shadow-sm text-[12px] font-bold text-content-secondary uppercase tracking-wider z-20 pointer-events-none border border-white/20">
                  web-ifc レンダリング (モック)
                </div>
                <Viewer 
                  elements={currentElements} 
                  selectedElement={selectedElement} 
                  setSelectedElement={handleElementSelect}
                  checkResult={checkResult}
                  targetElements={getTargetElements()}
                />
              </div>
              
              {/* チェック結果 */}
              <div className="h-72 bg-surface-base border-t border-border-divider flex flex-col shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-20">
                {checkResult ? (
                  <div className="flex-1 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-surface-panel">
                      {!checkResult.isExploreMode && (
                        <div className="h-full bg-[#24A148] transition-all duration-1000 ease-out" style={{ width: `${Math.round((checkResult.ok / checkResult.total) * 100)}%` }}></div>
                      )}
                    </div>
                    <div className="p-lg flex-1 overflow-y-auto">
                      <div className="flex justify-between items-end mb-4">
                        <div className="font-medium text-[20px]">
                          {checkResult.isExploreMode ? (
                            <span>{checkResult.total}件を対象として検出</span>
                          ) : (
                            <span>{checkResult.total}件を対象に検証 <span className="text-content-disabled mx-2">/</span> <span className="text-[#24A148] font-bold">{checkResult.ok}件 OK</span> <span className="text-content-disabled mx-2">/</span> <span className="text-[#DA1E28] font-bold">{checkResult.ng}件 NG</span></span>
                          )}
                        </div>
                        <div className="flex items-center gap-md">
                          <button className="text-content-tertiary hover:text-content-secondary transition-colors" onClick={() => setCheckResult(null)}><X size={20} /></button>
                        </div>
                      </div>

                      <div>
                        <div className="text-[12px] font-bold text-content-secondary uppercase tracking-wider mb-3">
                          {checkResult.isExploreMode ? '対象要素' : '検証結果'}
                        </div>
                        <div className="space-y-2">
                          {checkResult.items.map((item: any) => {
                            const isSelected = selectedElement?.id === item.id;
                            return (
                              <div 
                                key={item.id} 
                                onClick={() => handleElementSelect(item)}
                                className={`text-[14px] flex gap-md py-sm px-base rounded-md border items-center cursor-pointer transition-colors ${
                                  isSelected 
                                    ? 'bg-state-selected border-border-focus-ring ring-1 ring-border-focus-ring' 
                                    : 'bg-surface-panel border-border-divider hover:bg-state-hover'
                                }`}
                              >
                                <span className={`w-16 font-mono text-[12px] ${isSelected ? 'text-content-brand' : 'text-content-tertiary'}`}>#{item.id}</span>
                                <span className={`w-24 font-medium ${isSelected ? 'text-content-brand' : 'text-content-primary'}`}>{item.type}</span>
                                <span className={`w-32 truncate ${isSelected ? 'text-content-brand' : 'text-content-secondary'}`}>Name: {item.name}</span>
                                <span className={`flex-1 truncate ${isSelected ? 'text-content-brand' : 'text-content-secondary'}`}>{item.storey}{item.space ? ` > ${item.space}` : ''}</span>
                                {!checkResult.isExploreMode && (
                                  item.ok ? (
                                    <span className="text-[#24A148] font-medium bg-[#DEFBE6] px-2 py-0.5 rounded text-[12px] whitespace-nowrap">合格</span>
                                  ) : (
                                    <span className="text-[#DA1E28] font-medium bg-[#FFF1F1] px-2 py-0.5 rounded text-[12px] whitespace-nowrap">{item.reason}</span>
                                  )
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-[14px] font-medium text-content-tertiary bg-surface-panel/50 p-lg">
                    <div className="w-full h-full border-2 border-dashed border-border-divider rounded-lg flex items-center justify-center">
                      チェックを実行するとここに結果が表示されます
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Panel */}
        <div className="w-80 bg-surface-base border-l border-border-divider flex flex-col relative z-20 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.02)]">
          {!isLoaded && (
            <div className="absolute inset-0 bg-surface-base/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-xl text-center text-content-secondary">
              <div className="w-16 h-16 bg-surface-panel rounded-round flex items-center justify-center mb-4 border border-border-divider shadow-sm">
                <span className="text-2xl font-bold text-content-disabled">✓</span>
              </div>
              <p className="text-[16px] font-bold text-content-primary leading-relaxed">IFCファイルを開くと<br/>チェックを定義できます</p>
            </div>
          )}
          <RightPanel 
            selectedNode={selectedNode}
            selectedElement={selectedElement}
            targetScope={targetScope} setTargetScope={setTargetScope}
            requires={requires} setRequires={setRequires}
            checkName={checkName} setCheckName={setCheckName}
            onRunCheck={handleRunCheck}
          />
        </div>
      </div>

      {/* Bottom Panel (Result) */}
      {/* Moved to center panel */}
    </div>
  );
}
