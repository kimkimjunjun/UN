import React, { useState } from 'react';

interface ClickedProfilePictureProps {
  onClose: () => void;
  onFileSelect: (file: File) => void;
}

const ClickedProfilePicture: React.FC<ClickedProfilePictureProps> = ({ onClose, onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  const handleRegister = () => {
    if (selectedFile) {
      // 파일 업로드 로직 추가
      console.log('파일 업로드:', selectedFile);
      onClose(); // 모달 닫기
    }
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
        <h2 className="text-white text-xl font-bold">사진 등록하기</h2>
        
        <div className="flex w-full items-center">
          <label className="flex-1 p-2 bg-black text-white rounded-l-lg cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <span>
              {selectedFile ? selectedFile.name : '+ 프로필에 사용할 사진을 업로드해주세요.'}
            </span>
          </label>
        </div>

        <div className="flex gap-4 w-full">
          <button
            onClick={handleCancel}
            className="flex-1 py-3 bg-gray-500 text-white rounded-lg"
          >
            취소
          </button>
          <button
            onClick={handleRegister}
            className="flex-1 py-3 bg-brand-yellow text-white rounded-lg"
          >
            등록하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClickedProfilePicture;
