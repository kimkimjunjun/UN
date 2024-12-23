import React, { useState } from 'react';
import EpisodeContainer from './Episode/EpisodeContainer';

interface PrologueFile {
  id: string;
  name: string;
}

const SpeechCurriculum: React.FC = () => {
  const [prologueTitle, setPrologueTitle] = useState('');
  const [prologueFiles, setPrologueFiles] = useState<PrologueFile[]>([]);
  const [episodes, setEpisodes] = useState<number[]>([1]); // 에피소드 번호 관리

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files).map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name
      }));
      setPrologueFiles([...prologueFiles, ...newFiles]);
    }
  };

  const removeFile = (fileId: string) => {
    setPrologueFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const addEpisode = () => {
    if (episodes.length >= 5) return; // 최대 5개까지만 추가 가능
    setEpisodes(prev => [...prev, prev.length + 1]);
  };

  return (
    <div className="flex-1 space-y-4">
      {/* 메인 제목 */}
      <h1 className="text-[34px] fontFamily-pretendard font-bold text-start ml-8">프롤로그</h1>

      {/* 프롤로그 섹션 */}
      <div className="space-y-4 ml-4">
        <div className="space-y-2">
          <h2 className="text-[20px] fontFamily-pretendard text-start ml-4 mt-8">프롤로그 제목</h2>
          <input
            type="text"
            value={prologueTitle}
            onChange={(e) => setPrologueTitle(e.target.value)}
            placeholder="제목 입력란 (최대 50자)"
            className="w-full p-4 bg-neutral-dark-gray rounded-lg text-white h-10"
          />
        </div>

        {/* 파일 업로드 섹션 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/50">
            <label htmlFor="file-upload" className="cursor-pointer flex items-center gap-2 hover:text-white group">
              <span className="text-2xl transform transition-transform duration-300 group-hover:rotate-45">+</span>
              <span className='ml-8'>대본과 강연에 필요한 파일을 업로드해주세요. 파일은 반드시 PDF 형태여야 합니다.</span>
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".pdf"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* 업로드된 파일 목록 */}
          {prologueFiles.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {prologueFiles.map(file => (
                <div 
                  key={file.id}
                  className="bg-white text-black px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <span>{file.name}</span>
                  <button 
                    onClick={() => removeFile(file.id)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 구분선 */}
      <div className="border-b border-neutral-gray my-8 ml-4" />

      {/* 에피소드 섹션 */}
      <div className="space-y-8 ml-4">
        {episodes.map((episodeNumber) => (
          <div key={episodeNumber}>
            <EpisodeContainer episodeNumber={episodeNumber} />
            {episodeNumber !== episodes.length && <div className="border-b border-neutral-gray my-8" />}
          </div>
        ))}
      </div>

      {/* 에피소드 추가 버튼 */}
      {episodes.length < 3 && (
        <button 
          className="w-full bg-neutral-dark-gray text-white py-3 rounded-lg hover:bg-neutral-gray transition-colors mt-8"
          onClick={addEpisode}
        >
          + 에피소드 추가하기 (최대 2개까지 개설 가능합니다.)
        </button>
      )}
    </div>
  );
};

export default SpeechCurriculum; 