import React, { useState } from 'react'

const Lecture_2: React.FC = () => {
    const [selectedQuestions, setSelectedQuestions] = useState<number[]>([])
    const [answers, setAnswers] = useState<{ [key: string]: string }>({})

    const handleQuestionSelect = (index: number) => {
        setSelectedQuestions((prev) => {
            // 이미 선택된 경우 제거
            if (prev.includes(index)) {
                return prev.filter((i) => i !== index)
            }
            // 3개 초과 선택 방지
            if (prev.length >= 3) {
                return prev
            }
            // 새로운 질문 추가
            return [...prev, index]
        })
    }

    const handleAnswerChange = (questionId: string, value: string) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: value
        }))
    }

    const questions = [
        '1. 오픽 기간 이 분야에서 활동해 오시면서, 가장 기억에 남는 변화나 트렌드는 무엇인가요?',
        '2. 이 강의을 기획하면서 본인의 경력 중 어떤 경험을 가장 반영하고자 하셨나요?',
        '3. 이 강의을 통해 포메이들에게 전하고 싶은 중요한 조언은 무엇인가요?',
        '4. 오픽 경력 속에서 직면했던 가장 큰 도전과 그 극복 과정에 대해 이야기해 주실 수 있나요?',
        '5. 이 분야에서 이루신 가장 큰 성취는 무엇이라고 생각하시나요?',
        '6. 본인만의 철학, 이 분야에 끌을 올리게 됐었던 매력적인 포메이들에게 말하고 싶은 역량은 어떻게 달라졌나요?',
        '7. 오픽 경력을 이어온 비결이라도 있다고 생각하시나요?',
        '8. 강의 내용이 현재 실무에서 어떻게 적용될 수 있는지 구체적인 사례를 들려주실 수 있나요?',
        '9. 이 강의을 통해 청중들이 얻드시 기대하시는 무엇이라고 생각하시나요?',
        '10. 이 강의의 강점을 몇해 청중에게 제공하고자 하는 가치는 무엇인가요?'
    ]

    return (
        <div className="flex-1 space-y-6 text-start">
            <div className="ml-4">
                <h1 className="fontFamily-pretendard text-[34px] font-bold">
                    강의 상세 정보
                </h1>

                {/* 무엇을 말하고 싶나요? */}
                <div>
                    <h2 className="fontFamily-pretendard mt-8 mb-2 text-[20px] font-bold">
                        무엇을 알려주고 싶나요?
                    </h2>
                    <p className="text-[14px] text-white/50">
                        강의를 통해 수강생들이 배우게 되는 지식과 정보를 사진과
                        설명 등으로 자유롭게 기입해주세요.
                    </p>
                    <textarea
                        id="lecture-content"
                        placeholder="강의 정보 입력란 (최대 1000자)"
                        className="bg-neutral-dark-gray mt-4 h-[120px] w-full rounded-lg p-4 text-white"
                        value={answers['lecture-content'] || ''}
                        onChange={(e) =>
                            handleAnswerChange(
                                'lecture-content',
                                e.target.value
                            )
                        }
                    />
                </div>

                {/* 강사 인터뷰 */}
                <div className="mt-12">
                    <h2 className="fontFamily-pretendard mb-4 text-[20px] font-bold">
                        강사 인터뷰
                    </h2>
                    <p className="mb-4 text-[14px] text-white/50">
                        인터뷰 질문을 최소 3개를 선택하여 답변해주세요. (현재{' '}
                        {selectedQuestions.length}/3 선택됨)
                    </p>

                    <div className="space-y-6">
                        {questions.map((question, index) => (
                            <div key={index} className="space-y-2">
                                <div
                                    className="flex cursor-pointer items-center gap-2"
                                    onClick={() => handleQuestionSelect(index)}
                                >
                                    <div
                                        className={`h-6 w-6 ${
                                            selectedQuestions.includes(index)
                                                ? 'text-white'
                                                : 'text-neutral-dark-gray'
                                        } flex items-center justify-center transition-colors`}
                                    >
                                        <span
                                            className={`${
                                                selectedQuestions.includes(
                                                    index
                                                )
                                                    ? 'text-white'
                                                    : 'text-white/50'
                                            }`}
                                        >
                                            ✓
                                        </span>
                                    </div>
                                    <p className="text-[14px] text-white">
                                        {question}
                                    </p>
                                </div>
                                {selectedQuestions.includes(index) && (
                                    <textarea
                                        id={`question-${index + 1}`}
                                        placeholder="답변 입력란 (최대 1000자)"
                                        className="bg-neutral-dark-gray mt-2 ml-8 h-[120px] w-full rounded-lg p-4 text-white"
                                        value={
                                            answers[`question-${index + 1}`] ||
                                            ''
                                        }
                                        onChange={(e) =>
                                            handleAnswerChange(
                                                `question-${index + 1}`,
                                                e.target.value
                                            )
                                        }
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 강연 추천 대상 */}
                <div className="mt-12">
                    <h2 className="fontFamily-pretendard mb-4 text-[20px] font-bold">
                        강의 추천 대상
                    </h2>
                    <p className="mb-4 text-[14px] text-white/50">
                        강의 추천대상을 작성해주세요.
                    </p>
                    <textarea
                        id="target-audience"
                        placeholder="강의 대상 입력란 (최대 300자)"
                        className="bg-neutral-dark-gray h-[120px] w-full rounded-lg p-4 text-white"
                        value={answers['target-audience'] || ''}
                        onChange={(e) =>
                            handleAnswerChange(
                                'target-audience',
                                e.target.value
                            )
                        }
                    />
                </div>
            </div>
        </div>
    )
}

export default Lecture_2
