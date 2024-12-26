import React, { useState } from 'react';
import useUrlStore from '../../store/useUrlStore';

interface ClickedSelfMarketingProps {
  onClose: () => void;
}

const ClickedSelfMarketing: React.FC<ClickedSelfMarketingProps> = ({ onClose }) => {
  const [inputValue, setInputValue] = useState('');
  const [tempUrls, setTempUrls] = useState<string[]>([]);
  const { addUrl } = useUrlStore();

  const handleAddUrl = () => {
    if (inputValue) {
      setTempUrls([...tempUrls, inputValue]);
      setInputValue('');
    }
  };

  const handleDeleteUrl = (index: number) => {
    setTempUrls(tempUrls.filter((_, i) => i !== index));
  };

  const handleComplete = () => {
    tempUrls.forEach((url) => addUrl(url));
    onClose(); // 모달 닫기
  };

  const handleCancel = () => {
    onClose(); // 모달 닫기
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 블러 처리된 배경 */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* 모달 컨텐츠 */}
      <div className="relative bg-neutral-dark-gray rounded-lg p-8 w-[400px] flex flex-col items-center space-y-4">
        <h2 className="text-white text-xl font-bold">URL 등록하기</h2>
        
        <div className="flex w-full">
          <input
            type="text"
            placeholder="사이트의 URL을 입력하세요."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 p-2 bg-black text-white rounded-lg"
          />
          <button
            onClick={handleAddUrl}
            className="bg-blue-500 text-white px-4 rounded-r-lg relative left-[10px]"
          >
            추가
          </button>
        </div>

        <div className="w-full space-y-2">
          {tempUrls.map((url, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-white">{url}</span>
              <button
                onClick={() => handleDeleteUrl(index)}
                className="text-neutral-light-gray bg-transparent rounded-lg p-2"
              >
                x
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-4 w-full">
          <button
            onClick={handleCancel}
            className="flex-1 py-3 bg-gray-500 text-white rounded-lg"
          >
            취소
          </button>
          <button
            onClick={handleComplete}
            className="flex-1 py-3 bg-brand-yellow text-white rounded-lg"
          >
            완료
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClickedSelfMarketing;
