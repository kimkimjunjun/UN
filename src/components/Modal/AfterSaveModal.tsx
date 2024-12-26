import React from 'react';

interface AfterSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const AfterSaveModal: React.FC<AfterSaveModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    // 모달 배경 (블러 처리)
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 블러 처리된 오버레이 */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 모달 컨텐츠 */}
      <div className="relative bg-white rounded-lg p-8 w-[400px] flex flex-col items-center space-y-6">
        {/* 경고 아이콘 */}
        <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center">
          <span className="text-red-500 text-2xl font-bold">!</span>
        </div>
        
        {/* 모달 텍스트 */}
        <div className="text-center space-y-2 text-black">
          <p className="text-lg">지금 보는 페이지를 저장하고</p>
          <p className="text-lg">다음 페이지로 이동하시겠습니까?</p>
        </div>
        
        {/* 버튼 그룹 */}
        <div className="flex gap-4 w-full">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-neutral-gray text- rounded-lg hover:bg-neutral-gray/80 transition-colors"
          >
            아니오
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 bg-brand-yellow text-white rounded-lg hover:bg-brand-yellow/80 transition-colors"
          >
            예
          </button>
        </div>
      </div>
    </div>
  );
};

export default AfterSaveModal;
