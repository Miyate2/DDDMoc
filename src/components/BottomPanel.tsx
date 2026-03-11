import { X } from 'lucide-react';

export default function BottomPanel({ checkResult, onShowDetails, onClose }: any) {
  if (!checkResult) return null;

  const isExploreMode = checkResult.isExploreMode;
  const okPercent = isExploreMode ? 100 : Math.round((checkResult.ok / checkResult.total) * 100);

  return (
    <div className="h-56 bg-surface-base border-t flex flex-col shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.05)] z-20 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-surface-panel">
        {!isExploreMode && (
          <div className="h-full bg-[#DEFBE6]0 transition-all duration-1000 ease-out" style={{ width: `${okPercent}%` }}></div>
        )}
      </div>
      <div className="p-lg flex-1 overflow-y-auto">
        <div className="flex justify-between items-end mb-4">
          <div className="font-medium text-[20px]">
            {isExploreMode ? (
              <span>{checkResult.total}件を対象として検出</span>
            ) : (
              <span>{checkResult.total}件を対象に検証 <span className="text-content-disabled mx-2">/</span> <span className="text-[#24A148] font-bold">{checkResult.ok}件 OK</span> <span className="text-content-disabled mx-2">/</span> <span className="text-[#DA1E28] font-bold">{checkResult.ng}件 NG</span></span>
            )}
          </div>
          <div className="flex items-center gap-md">
            <button className="text-[14px] font-medium text-content-brand hover:text-blue-800 hover:underline transition-colors" onClick={onShowDetails}>詳細を見る</button>
            <button className="text-content-tertiary hover:text-content-secondary transition-colors" onClick={onClose}><X size={20} /></button>
          </div>
        </div>

        <div>
          <div className="text-[12px] font-bold text-content-secondary uppercase tracking-wider mb-3">
            {isExploreMode ? '対象要素' : '検証結果'}
          </div>
          <div className="space-y-2">
            {checkResult.items.slice(0, 3).map((item: any) => (
              <div key={item.id} className="text-[14px] flex gap-md py-sm px-base bg-surface-panel rounded-md border border-border-divider items-center">
                <span className="w-16 text-content-tertiary font-mono text-[12px]">#{item.id}</span>
                <span className="w-24 font-medium text-content-primary">{item.type}</span>
                <span className="w-32 text-content-secondary truncate">Name: {item.name}</span>
                <span className="flex-1 text-content-secondary truncate">{item.storey}{item.space ? ` > ${item.space}` : ''}</span>
                {!isExploreMode && (
                  item.ok ? (
                    <span className="text-[#24A148] font-medium bg-[#DEFBE6] px-2 py-0.5 rounded text-[12px] whitespace-nowrap">合格</span>
                  ) : (
                    <span className="text-[#DA1E28] font-medium bg-[#FFF1F1] px-2 py-0.5 rounded text-[12px] whitespace-nowrap">{item.reason}</span>
                  )
                )}
              </div>
            ))}
            {checkResult.items.length > 3 && (
              <div className="text-[14px] text-content-brand mt-3 cursor-pointer hover:underline font-medium inline-block" onClick={onShowDetails}>
                すべて表示
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
