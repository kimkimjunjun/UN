import { twMerge } from 'tailwind-merge'

interface LecturerCenterTalkCurriculumPageProps {
    className?: string
}

export const LecturerCenterTalkCurriculumPage = ({
    className
}: LecturerCenterTalkCurriculumPageProps) => {
    return <div className={twMerge(`flex flex-col`, className)}>Hello</div>
}
