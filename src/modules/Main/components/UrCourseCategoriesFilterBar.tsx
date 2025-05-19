import { twMerge } from 'tailwind-merge'
import { UrCategory } from '@/modules/Main/services/mainService.ts'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrCourseCategoriesFilterBarProps = {
    className?: string
    categories: UrCategory[]
    selectedCategoryId?: number
    onCategorySelected?: (categoryId?: number) => void
}

export const UrCourseCategoriesFilterBar = ({
    className,
    categories,
    selectedCategoryId,
    onCategorySelected
}: UrCourseCategoriesFilterBarProps) => {
    return (
        <div
            className={twMerge(
                'flex flex-row gap-[8px] overflow-x-auto',
                className
            )}
        >
            <FilterBarItem
                text={'전체'}
                isSelected={selectedCategoryId === undefined}
                onClick={() => {
                    onCategorySelected?.(undefined)
                }}
            />
            {categories.map((c) => {
                const isSelected = selectedCategoryId === c.mainCategoryId
                return (
                    <FilterBarItem
                        key={c.mainCategoryId}
                        text={c.name}
                        imageUrl={c.imageUrl}
                        onClick={() => {
                            onCategorySelected?.(c.mainCategoryId)
                        }}
                        isSelected={isSelected}
                    />
                )
            })}
        </div>
    )
}

type CategoryItem = {
    className?: string
    text: string
    imageUrl?: string
    isSelected: boolean
    onClick?: () => void
}

export const FilterBarItem = ({
    className,
    text,
    imageUrl,
    isSelected,
    onClick
}: CategoryItem) => {
    return (
        <div
            className={twMerge(
                'border-ur-gray-scale-300 flex cursor-pointer flex-row flex-nowrap items-center justify-center rounded-full border-[1.5px] px-[16px] py-[10px]',
                isSelected && 'bg-ur-primary-1 text-ur-white cursor-default',
                className
            )}
            onClick={onClick}
        >
            {imageUrl && (
                <div
                    className={'bg-ur-secondary-1 h-[24px] w-[24px]'}
                    style={{
                        WebkitMaskImage: `url(${imageUrl})`,
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskSize: '100% 100%'
                    }}
                />
            )}
            <UrText className={'text-nowrap'} text={text} variant={'body-m'} />
        </div>
    )
}
