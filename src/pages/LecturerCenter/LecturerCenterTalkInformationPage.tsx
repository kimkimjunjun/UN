import { twMerge } from 'tailwind-merge'

interface LecturerCenterTalkInformationPageProps {
    className?: string
}

export const LecturerCenterTalkInformationPage = ({
    className
}: LecturerCenterTalkInformationPageProps) => {
    return <div className={twMerge(`flex flex-col`, className)}>Hello</div>
}
