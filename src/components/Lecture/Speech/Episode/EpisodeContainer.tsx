import React, { useState } from 'react'

interface LectureFile {
    id: string
    name: string
}

interface Lecture {
    id: number
    title: string
    files: LectureFile[]
}

interface Props {
    episodeNumber: number
}

const EpisodeContainer: React.FC<Props> = ({ episodeNumber }) => {
    const [episodeTitle, setEpisodeTitle] = useState<string>('')
    const [lectures, setLectures] = useState<Lecture[]>([
        { id: 1, title: '주제를 입력하세요.', files: [] }
    ])

    const handleFileUpload = (
        lectureId: number,
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const files = e.target.files
        if (files) {
            const newFiles = Array.from(files).map((file) => ({
                id: Math.random().toString(36).substr(2, 9),
                name: file.name
            }))

            setLectures((prev) =>
                prev.map((lecture) => {
                    if (lecture.id === lectureId) {
                        return {
                            ...lecture,
                            files: [...lecture.files, ...newFiles]
                        }
                    }
                    return lecture
                })
            )
        }
    }

    const removeFile = (lectureId: number, fileId: string) => {
        setLectures((prev) =>
            prev.map((lecture) => {
                if (lecture.id === lectureId) {
                    return {
                        ...lecture,
                        files: lecture.files.filter(
                            (file) => file.id !== fileId
                        )
                    }
                }
                return lecture
            })
        )
    }

    const addLecture = () => {
        if (lectures.length >= 3) return
        const newLectureId = lectures.length + 1
        setLectures((prev) => [
            ...prev,
            { id: newLectureId, title: '주제를 입력하세요.', files: [] }
        ])
    }

    return (
        <div className="space-y-6">
            <h2 className="fontFamily-pretendard mt-8 text-start text-[24px] font-bold">
                에피소드 {episodeNumber}
            </h2>

            <div className="space-y-2">
                <h3 className="fontFamily-pretendard text-start text-[16px]">
                    에피소드 제목
                </h3>
                <input
                    type="text"
                    placeholder="제목 입력란 (최대 50자)"
                    className="bg-neutral-dark-gray h-10 w-full rounded-lg p-4 text-white"
                    value={episodeTitle}
                    onChange={(e) => setEpisodeTitle(e.target.value)}
                />
            </div>

            {lectures.map((lecture) => (
                <div key={lecture.id} className="space-y-2">
                    <h3 className="fontFamily-pretendard text-start text-[16px]">
                        강의 {lecture.id}
                    </h3>
                    <input
                        type="text"
                        placeholder="제목 입력란 (최대 50자)"
                        className="bg-neutral-dark-gray h-10 w-full rounded-lg p-4 text-white"
                        value={lecture.title}
                        onChange={(e) => {
                            setLectures((prev) =>
                                prev.map((l) =>
                                    l.id === lecture.id
                                        ? { ...l, title: e.target.value }
                                        : l
                                )
                            )
                        }}
                    />
                    <div className="space-y-2">
                        <label
                            htmlFor={`file-upload-${lecture.id}`}
                            className="group flex cursor-pointer items-center gap-2 text-white/50"
                        >
                            <span className="transform text-2xl transition-transform duration-300 group-hover:rotate-45">
                                +
                            </span>
                            <span>
                                대본과 강연에 필요한 파일을 업로드해주세요.
                                파일은 반드시 PDF형태여야 합니다.
                            </span>
                        </label>
                        <input
                            id={`file-upload-${lecture.id}`}
                            type="file"
                            accept=".pdf"
                            multiple
                            onChange={(e) => handleFileUpload(lecture.id, e)}
                            className="hidden"
                        />
                        {lecture.files.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {lecture.files.map((file) => (
                                    <div
                                        key={file.id}
                                        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-black"
                                    >
                                        <span>{file.name}</span>
                                        <button
                                            onClick={() =>
                                                removeFile(lecture.id, file.id)
                                            }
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
            ))}
            {lectures.length < 3 && (
                <button
                    className="group mt-4 flex items-center justify-center gap-2 bg-transparent text-white/50"
                    onClick={addLecture}
                >
                    <span className="transform text-2xl transition-transform duration-300 group-hover:rotate-45 group-hover:text-white">
                        +
                    </span>
                    <span className="text-[18px] hover:text-white">
                        강의 추가하기
                    </span>
                </button>
            )}
        </div>
    )
}

export default EpisodeContainer
