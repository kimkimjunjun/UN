import { useEffect } from 'react'

/**
 * ref 요소 바깥을 클릭하면 onClickOutside 콜백 실행
 * @param ref - 감지할 요소의 ref
 * @param onClickOutside - ref 밖 클릭 시 실행할 함수
 */
const useClickOutside = (
    ref: React.RefObject<HTMLElement>,
    onClickOutside: () => void
) => {
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                onClickOutside()
            }
        }

        document.addEventListener('mousedown', handleClick)

        return () => {
            document.removeEventListener('mousedown', handleClick)
        }
    }, [ref, onClickOutside])
}

export default useClickOutside
