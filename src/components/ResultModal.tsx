import { useState } from 'react';
import { X, Download } from 'lucide-react';

export default function ResultModal({ checkResult, checkName, onClose }: any) {
  const [filter, setFilter] = useState<'all' | 'ok' | 'ng'>('all');

  if (!checkResult) return null;
  const isExploreMode = checkResult.isExploreMode;

  const filteredItems = checkResult.items.filter((i: any) => {
    if (filter === 'all') return true;
    if (filter === 'ok') return i.ok;
    if (filter === 'ng') return !i.ok;
    return true;
  });

  return (
    <div className="fixed inset-0 bg-content-primary/60 backdrop-blur-sm flex items-center justify-center z-50 p-md">
      <div className="bg-surface-base rounded-lg shadow-2xl w-full max-w-5xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-lg border-b bg-surface-base">
          <h2 className="text-[24px] font-bold text-content-primary">{checkName} <span className="text-content-tertiary font-normal ml-2">結果</span></h2>
          <button onClick={onClose} className="text-content-tertiary hover:text-content-secondary hover:bg-surface-panel p-1.5 rounded-round transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-lg border-b bg-surface-panel flex justify-between items-center">
          <div className="font-medium text-[20px]">
            {isExploreMode ? (
              <span className="text-content-primary">{checkResult.total}件対象</span>
            ) : (
              <span className="text-content-primary">{checkResult.total}件対象 <span className="text-content-disabled mx-2">/</span> <span className="text-[#24A148] font-bold">{checkResult.ok}件 OK</span> <span className="text-content-disabled mx-2">/</span> <span className="text-[#DA1E28] font-bold">{checkResult.ng}件 NG</span></span>
            )}
          </div>
          
          <div className="flex items-center gap-md">
            {!isExploreMode && (
              <div className="flex bg-surface-base border border-border-divider rounded-lg overflow-hidden text-[14px] shadow-sm">
                <button className={`px-md py-sm transition-colors ${filter === 'all' ? 'bg-state-selected text-content-brand font-bold' : 'text-content-secondary hover:bg-surface-panel'}`} onClick={() => setFilter('all')}>すべて</button>
                <button className={`px-md py-sm border-l border-border-divider transition-colors ${filter === 'ok' ? 'bg-[#DEFBE6] text-[#24A148] font-bold' : 'text-content-secondary hover:bg-surface-panel'}`} onClick={() => setFilter('ok')}>OKのみ</button>
                <button className={`px-md py-sm border-l border-border-divider transition-colors ${filter === 'ng' ? 'bg-[#FFF1F1] text-[#DA1E28] font-bold' : 'text-content-secondary hover:bg-surface-panel'}`} onClick={() => setFilter('ng')}>NGのみ</button>
              </div>
            )}
            <button className="flex items-center gap-sm text-[14px] font-medium border border-border-default rounded-lg px-md py-sm bg-surface-base hover:bg-surface-panel text-content-primary transition-colors shadow-sm">
              <Download size={16} /> CSVダウンロード
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-0">
          <table className="w-full text-[14px] text-left border-collapse">
            <thead className="text-[12px] text-content-secondary uppercase bg-surface-panel sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-lg py-4 font-bold tracking-wider">ID</th>
                <th className="px-lg py-4 font-bold tracking-wider">種別</th>
                <th className="px-lg py-4 font-bold tracking-wider">Name</th>
                <th className="px-lg py-4 font-bold tracking-wider">場所</th>
                {!isExploreMode && (
                  <>
                    <th className="px-lg py-4 font-bold tracking-wider">結果</th>
                    <th className="px-lg py-4 font-bold tracking-wider">失敗理由</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-divider">
              {filteredItems.map((item: any) => (
                <tr key={item.id} className="hover:bg-state-selected/50 transition-colors">
                  <td className="px-lg py-base text-content-tertiary font-mono text-[12px]">#{item.id}</td>
                  <td className="px-lg py-base font-medium text-content-primary">{item.type}</td>
                  <td className="px-lg py-base text-content-primary">{item.name}</td>
                  <td className="px-lg py-base text-content-secondary">{item.storey}{item.space ? ` > ${item.space}` : ''}</td>
                  {!isExploreMode && (
                    <>
                      <td className="px-lg py-base">
                        {item.ok ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-round text-[12px] font-medium bg-green-100 text-green-800">OK</span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-round text-[12px] font-medium bg-red-100 text-red-800">NG</span>
                        )}
                      </td>
                      <td className="px-lg py-base text-[#DA1E28] font-medium text-[12px]">{item.reason}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
