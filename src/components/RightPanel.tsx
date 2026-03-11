import { useState, useEffect } from 'react';
import { X, Plus, ChevronRight } from 'lucide-react';
import yaml from 'js-yaml';

export default function RightPanel({
  selectedNode,
  selectedElement,
  targetScope, setTargetScope,
  requires, setRequires,
  checkName, setCheckName,
  onRunCheck
}: any) {
  const [isAddingRequire, setIsAddingRequire] = useState(false);
  const [reqType, setReqType] = useState('property');
  const [pset, setPset] = useState('Pset_PipeSegmentTypeCommon');
  const [propName, setPropName] = useState('接合方式');
  const [expectedValue, setExpectedValue] = useState('ねじ込み');
  const [cardinality, setCardinality] = useState('required');

  // 自動生成チェック名
  useEffect(() => {
    if (selectedNode) {
      const scopeName = 
        targetScope === 'self' ? '自身' :
        targetScope === 'children' ? '子要素' :
        targetScope === 'parent' ? '親要素' : '同カテゴリ';
      setCheckName(`${selectedNode.name} の ${scopeName} チェック`);
    }
  }, [selectedNode, targetScope]);

  const handleAddRequire = () => {
    setRequires([...requires, {
      type: reqType,
      propertySet: reqType === 'property' ? pset : undefined,
      baseName: propName,
      expectedValue,
      cardinality
    }]);
    setIsAddingRequire(false);
  };

  const handleSave = () => {
    const data = {
      check: {
        name: checkName,
        target: {
          node: selectedNode?.name,
          scope: targetScope
        },
        require: requires.length > 0 ? requires : undefined
      }
    };
    const yamlStr = yaml.dump(data);
    const blob = new Blob([yamlStr], { type: 'text/yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'check_definition.yml';
    a.click();
  };

  const isRunDisabled = !selectedNode && !selectedElement;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="p-md border-b font-medium bg-surface-panel/50">チェック定義</div>
      <div className="flex-1 overflow-y-auto p-md space-y-6">
        
        {/* チェック名 */}
        <div>
          <label className="block text-[12px] font-bold text-content-secondary uppercase tracking-wider mb-2">チェック名</label>
          <input 
            type="text" 
            className="w-full border border-border-default rounded-md px-base py-sm text-[14px] focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring transition-shadow"
            value={checkName}
            onChange={(e) => setCheckName(e.target.value)}
            placeholder="チェック名を入力してください"
          />
        </div>

        {/* 対象 */}
        <div>
          <label className="block text-[12px] font-bold text-content-secondary uppercase tracking-wider mb-2">チェック対象範囲</label>
          <div className="border border-border-divider rounded-md p-base bg-surface-panel space-y-3">
            {!selectedNode && !selectedElement ? (
              <div className="text-[14px] text-content-tertiary">左のナビから起点となる要素を選んでください</div>
            ) : (
              <div className="text-[14px] font-medium text-content-primary bg-surface-base px-base py-sm border border-border-divider rounded shadow-sm mb-3">
                起点: {selectedNode ? selectedNode.name : selectedElement?.name}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="flex items-center gap-sm cursor-pointer">
                <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={targetScope === 'self'} onChange={() => setTargetScope('self')} disabled={!selectedNode} />
                <span className={`text-[14px] ${!selectedNode ? 'text-content-tertiary' : 'text-content-primary'}`}>選択した要素のみ</span>
              </label>
              <label className="flex items-center gap-sm cursor-pointer">
                <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={targetScope === 'children'} onChange={() => setTargetScope('children')} disabled={!selectedNode} />
                <span className={`text-[14px] ${!selectedNode ? 'text-content-tertiary' : 'text-content-primary'}`}>選択した要素の子要素</span>
              </label>
              <label className="flex items-center gap-sm cursor-pointer">
                <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={targetScope === 'parent'} onChange={() => setTargetScope('parent')} disabled={!selectedNode} />
                <span className={`text-[14px] ${!selectedNode ? 'text-content-tertiary' : 'text-content-primary'}`}>選択した要素の親要素</span>
              </label>
              <label className="flex items-center gap-sm cursor-pointer">
                <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={targetScope === 'category'} onChange={() => setTargetScope('category')} disabled={!selectedNode} />
                <span className={`text-[14px] ${!selectedNode ? 'text-content-tertiary' : 'text-content-primary'}`}>選択した要素のカテゴリ</span>
              </label>
            </div>
          </div>
        </div>

        {/* 確認内容 */}
        <div>
          <label className="block text-[12px] font-bold text-content-secondary uppercase tracking-wider mb-2">確認内容</label>
          <div className="space-y-3">
            {requires.length === 0 && !isAddingRequire && (
              <label className="flex items-center gap-sm text-[14px] p-base border border-border-divider rounded-md bg-surface-base cursor-pointer hover:bg-surface-panel transition-colors">
                <input type="radio" checked readOnly className="text-content-brand focus:ring-border-focus-ring" />
                <span className="text-content-primary">確認内容なし（探索のみ）</span>
              </label>
            )}
            
            {requires.map((req, i) => (
              <div key={i} className="border border-border-divider rounded-md p-base text-[14px] relative bg-surface-base shadow-sm">
                <div className="font-medium text-content-primary mb-1">
                  {req.type === 'property' ? `プロパティ: ${req.propertySet}` : req.type === 'attribute' ? '属性' : 'マテリアル'}
                </div>
                <div className="text-content-secondary flex items-center gap-1.5 flex-wrap">
                  <ChevronRight size={14} className="text-content-tertiary" /> 
                  <span>{req.baseName}</span>
                  {req.expectedValue && (
                    <>
                      <span className="text-content-tertiary">=</span>
                      <span className="font-medium text-content-brand">{req.expectedValue}</span>
                    </>
                  )}
                  <span className="text-[10px] uppercase tracking-wider font-bold bg-surface-panel text-content-secondary px-1.5 py-0.5 rounded ml-2">{req.cardinality}</span>
                </div>
                <button 
                  className="absolute top-base right-3 text-content-tertiary hover:text-content-primary transition-colors"
                  onClick={() => setRequires(requires.filter((_, idx) => idx !== i))}
                >
                  <X size={16} />
                </button>
              </div>
            ))}

            {!isAddingRequire ? (
              <button 
                className="w-full py-[10px] border-2 border-dashed border-border-default rounded-md text-[14px] font-medium text-content-brand hover:bg-state-selected hover:border-blue-300 transition-all flex items-center justify-center gap-1.5"
                onClick={() => setIsAddingRequire(true)}
              >
                <Plus size={16} /> 確認内容を追加
              </button>
            ) : (
              <div className="border border-border-divider rounded-md p-md bg-surface-panel space-y-4 text-[14px] shadow-inner">
                <div>
                  <div className="font-medium text-content-primary mb-2">確認内容の種類</div>
                  <div className="flex gap-md">
                    <label className="flex items-center gap-sm cursor-pointer">
                      <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={reqType === 'property'} onChange={() => { setReqType('property'); setPropName('接合方式'); setExpectedValue('ねじ込み'); }} /> 
                      <span>プロパティ</span>
                    </label>
                    <label className="flex items-center gap-sm cursor-pointer">
                      <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={reqType === 'attribute'} onChange={() => { setReqType('attribute'); setPropName('用途系統'); setExpectedValue('給水'); }} /> 
                      <span>属性</span>
                    </label>
                    <label className="flex items-center gap-sm cursor-pointer">
                      <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={reqType === 'material'} onChange={() => { setReqType('material'); setPropName('材質'); setExpectedValue('塩ビ（VP/VU）'); }} /> 
                      <span>マテリアル</span>
                    </label>
                  </div>
                </div>
                
                {reqType === 'property' && (
                  <>
                    <div>
                      <div className="font-medium text-content-primary mb-1.5">プロパティセット</div>
                      <select className="w-full border border-border-default rounded-md px-base py-sm bg-surface-base focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring" value={pset} onChange={e => setPset(e.target.value)}>
                        <option value="Pset_PipeSegmentTypeCommon">Pset_PipeSegmentTypeCommon</option>
                        <option value="Pset_DuctSegmentTypeCommon">Pset_DuctSegmentTypeCommon</option>
                        <option value="建具共通属性">建具共通属性</option>
                      </select>
                    </div>
                    <div>
                      <div className="font-medium text-content-primary mb-1.5">プロパティ名</div>
                      <select className="w-full border border-border-default rounded-md px-base py-sm bg-surface-base focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring" value={propName} onChange={e => setPropName(e.target.value)}>
                        <option value="接合方式">接合方式</option>
                        <option value="防火性能">防火性能</option>
                      </select>
                    </div>
                  </>
                )}

                {reqType === 'attribute' && (
                  <div>
                    <div className="font-medium text-content-primary mb-1.5">属性名</div>
                    <select className="w-full border border-border-default rounded-md px-base py-sm bg-surface-base focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring" value={propName} onChange={e => setPropName(e.target.value)}>
                      <option value="用途系統">用途系統</option>
                    </select>
                  </div>
                )}

                {reqType === 'material' && (
                  <div>
                    <div className="font-medium text-content-primary mb-1.5">マテリアル名</div>
                    <select className="w-full border border-border-default rounded-md px-base py-sm bg-surface-base focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring" value={propName} onChange={e => setPropName(e.target.value)}>
                      <option value="材質">材質</option>
                    </select>
                  </div>
                )}

                <div>
                  <div className="font-medium text-content-primary mb-1.5">期待する値</div>
                  <input 
                    type="text" 
                    className="w-full border border-border-default rounded-md px-base py-sm text-[14px] focus:outline-none focus:ring-2 focus:ring-border-focus-ring focus:border-border-focus-ring"
                    value={expectedValue}
                    onChange={(e) => setExpectedValue(e.target.value)}
                    placeholder="例: 塩ビ（VP/VU）"
                  />
                </div>

                <div>
                  <div className="font-medium text-content-primary mb-2">カーディナリティ</div>
                  <div className="flex gap-xl">
                    <label className="flex items-center gap-sm cursor-pointer">
                      <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={cardinality === 'required'} onChange={() => setCardinality('required')} /> 
                      <span>必須</span>
                    </label>
                    <label className="flex items-center gap-sm cursor-pointer">
                      <input type="radio" className="text-content-brand focus:ring-border-focus-ring" checked={cardinality === 'prohibited'} onChange={() => setCardinality('prohibited')} /> 
                      <span>禁止</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-base pt-2">
                  <button className="flex-1 bg-action-primary hover:bg-sys-primary text-content-on-primary font-medium rounded-md py-sm transition-colors shadow-sm" onClick={handleAddRequire}>追加する</button>
                  <button className="flex-1 border border-border-default hover:bg-surface-panel font-medium rounded-md py-sm bg-surface-base transition-colors" onClick={() => setIsAddingRequire(false)}>キャンセル</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ボタンエリア */}
      <div className="p-md border-t space-y-3 bg-surface-panel">
        <button 
          className={`w-full py-[10px] rounded-md font-medium text-content-on-primary shadow-sm transition-all ${isRunDisabled ? 'bg-content-disabled cursor-not-allowed' : 'bg-action-primary hover:bg-sys-primary hover:shadow'}`}
          disabled={isRunDisabled}
          onClick={onRunCheck}
        >
          チェック実行
        </button>
        <button 
          className="w-full py-[10px] rounded-md font-medium border border-border-default bg-surface-base hover:bg-surface-panel text-content-primary transition-colors"
          onClick={handleSave}
        >
          定義を保存
        </button>
      </div>
    </div>
  );
}
