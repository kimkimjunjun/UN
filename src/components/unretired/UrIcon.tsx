import React, { useState, useEffect } from 'react'
import { IconType } from 'react-icons'

import * as FaIcons from 'react-icons/fa'
import * as MdIcons from 'react-icons/md'
import * as HiIcons from 'react-icons/hi'

export type UrSvgIconName =
    | 'alarm_icon'
    | 'alarm_grey-2_icon'
    | 'apple_icon'
    | 'google_icon'
    | 'hamburger_icon'
    | 'kakao_icon'
    | 'left_arrow_icon'
    | 'naver_icon'
    | 'person_icon'
    | 'person_grey-2_icon'
    | 'right_arrow_icon'
    | 'search_icon'
    | 'edit_icon'
    | 'info_icon'
    | 'plus_icon'
    | 'next_icon'
    | 'prev_icon'
    | 'photo_icon'
    | 'close_icon'
    | 'settings_icon'
    | 'checkbox_empty_icon'
    | 'checkbox_enabled_icon'
    | 'agreement_checkbox_empty_icon'
    | 'video_next_icon'
    | 'video_prev_icon'
    | 'down_s_icon'
    | 'no_coupon_icon'
    | 'three_line_icon'
    | 'play_round_icon'

export type UrReactIconName =
    | keyof typeof FaIcons
    | keyof typeof MdIcons
    | keyof typeof HiIcons

export type UrIconName = UrSvgIconName | UrReactIconName

interface UrIconProps {
    name: UrIconName // 아이콘 이름 (예: "search", "FaUser")
    size?: number | string // 크기 조절 가능 (기본값 24px)
    forceReact?: boolean // true여야 색상 변경 가능(피그마에 지정 색상이 포함되어 있음)
    color?: string // 색상 변경 가능 (기본값 "currentColor")
    className?: string // 추가 클래스 적용 가능
    onClick?: () => void
}

const libraries = { ...FaIcons, ...MdIcons, ...HiIcons }

const UrIcon: React.FC<UrIconProps> = ({
    name,
    size = 24,
    forceReact = false,
    color = 'currentColor',
    className,
    onClick = () => {}
}) => {
    const [SvgIcon, setSvgIcon] = useState<React.FC<
        React.SVGProps<SVGSVGElement>
    > | null>(null)
    const [isImage, setIsImage] = React.useState(false)

    useEffect(() => {
        const getImportPromise = () => {
            if (forceReact) {
                return import(`@assets/icons/${name}.svg?react`)
            } else {
                return import(`@assets/icons/${name}.svg`)
            }
        }

        getImportPromise()
            .then((module) => {
                if (forceReact) {
                    setIsImage(false)
                    setSvgIcon(() => module.default)
                } else if (typeof module.default === 'string') {
                    setIsImage(true)
                    setSvgIcon(() => module.default)
                } else {
                    setIsImage(false)
                    setSvgIcon(() => module.default)
                }
            })
            .catch(() => {
                const ReactIcon = libraries[
                    name as keyof typeof libraries
                ] as IconType
                if (ReactIcon) {
                    setIsImage(false)
                    setSvgIcon(() => ReactIcon)
                } else {
                    console.error(`"${name}": not found.`)
                }
            })
    }, [name, forceReact])

    if (!SvgIcon) return null

    if (isImage) {
        return (
            <img
                src={SvgIcon as unknown as string}
                className={className}
                alt={name}
                style={{ width: `${size}px`, height: `${size}px` }}
                onClick={onClick}
            />
        )
    }

    return (
        <SvgIcon
            className={className}
            style={{ width: `${size}px`, height: `${size}px`, color }}
            onClick={onClick}
        />
    )
}

export default UrIcon
