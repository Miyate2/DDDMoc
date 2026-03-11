import { Canvas } from '@react-three/fiber';
import { OrbitControls, Edges } from '@react-three/drei';
import { IFCElement, CheckResult } from '../types';

interface ViewerProps {
  elements: IFCElement[];
  selectedElement: IFCElement | null;
  setSelectedElement: (el: IFCElement | null) => void;
  checkResult: CheckResult | null;
  targetElements: IFCElement[];
}

export default function Viewer({ elements, selectedElement, setSelectedElement, checkResult, targetElements }: ViewerProps) {
  return (
    <Canvas camera={{ position: [12, 12, 16], fov: 45 }} onPointerMissed={() => setSelectedElement(null)}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 20, 10]} intensity={1} />
      <directionalLight position={[-10, 10, -10]} intensity={0.5} />
      
      {elements.map((el) => {
        const isSelected = selectedElement?.id === el.id;
        const isTarget = targetElements.some(t => t.id === el.id);
        
        let color = '#9ca3af';
        let opacity = 1;
        let transparent = false;
        let geometryType = 'box';

        if (el.type === 'IFCSPACE') {
          color = '#3b82f6';
          opacity = 0.1;
          transparent = true;
        } else if (el.type === 'IFCSLAB') {
          color = '#9ca3af';
          opacity = 0.8;
          transparent = true;
        } else if (el.type === 'IFCWALL') {
          color = '#e5e7eb';
          opacity = 0.5;
          transparent = true;
        } else if (el.type === 'IFCDOOR') {
          color = '#8b5cf6';
          opacity = 0.9;
          transparent = true;
        } else if (el.type === 'IFCPIPESEGMENT') {
          geometryType = 'cylinder';
          opacity = 0.9;
          transparent = true;
          switch (el.systemType) {
            case '給水': color = '#06b6d4'; break; // シアン
            case '給湯': color = '#ef4444'; break; // 赤
            case '排水': color = '#9ca3af'; break; // 灰
            case '冷媒': color = '#10b981'; break; // 緑
            case '冷温水': color = '#d946ef'; break; // フクシア
            case '消火': color = '#991b1b'; break; // 濃赤
            default: color = '#14b8a6'; // ティール
          }
        } else if (el.type === 'IFCDUCTSEGMENT') {
          geometryType = 'box';
          opacity = 0.9;
          transparent = true;
          switch (el.systemType) {
            case '給気': color = '#2dd4bf'; break; // ティール
            case '還気': color = '#a855f7'; break; // 紫
            case '排気': color = '#f97316'; break; // オレンジ
            default: color = '#f59e0b'; // アンバー
          }
        }

        if (isTarget && !isSelected && !checkResult) {
          if (el.type === 'IFCSPACE') {
            color = '#3b82f6';
            opacity = 0.3;
          } else {
            color = '#3b82f6';
            opacity = 1;
            transparent = false;
          }
        }

        let emissive = '#000000';
        let emissiveIntensity = 0;

        if (checkResult && el.type !== 'IFCSPACE') {
          const res = checkResult.items.find((i) => i.id === el.id);
          if (res) {
            if (checkResult.isExploreMode) {
              color = '#3b82f6'; // 検出: 青
            } else {
              color = res.ok ? '#22c55e' : '#ef4444'; // 合格: 緑, 不合格: 赤
            }
            opacity = 1;
            transparent = false;
          } else {
            opacity = 0.1;
            transparent = true;
          }
        }

        if (isSelected) {
          color = '#6159FF'; // 選択: ブランドカラー (border-focus-ring)
          emissive = '#6159FF';
          emissiveIntensity = 0.6;
          opacity = 1;
          transparent = false;
        }

        return (
          <mesh
            key={el.id}
            position={el.position}
            rotation={el.rotation || [0, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedElement(el);
            }}
          >
            {geometryType === 'cylinder' ? (
              <cylinderGeometry args={[el.scale[0], el.scale[0], el.scale[1], 16]} />
            ) : (
              <boxGeometry args={el.scale as [number, number, number]} />
            )}
            <meshStandardMaterial 
              color={color} 
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
              transparent={transparent} 
              opacity={opacity} 
              depthWrite={!transparent}
            />
            <Edges scale={1} threshold={15} color={isSelected ? "#FFFFFF" : (transparent ? "#9ca3af" : "#4b5563")} />
          </mesh>
        );
      })}
      <OrbitControls makeDefault target={[0, 4.5, 0]} />
    </Canvas>
  );
}
