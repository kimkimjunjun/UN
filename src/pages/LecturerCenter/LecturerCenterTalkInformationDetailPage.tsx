import { twMerge } from 'tailwind-merge'

interface LecturerCenterTalkInformationDetailPageProps {
    className?: string
}

export const LecturerCenterTalkInformationDetailPage = ({
    className
}: LecturerCenterTalkInformationDetailPageProps) => {
    return <div className={twMerge(`flex flex-col`, className)}>Hello</div>
}
