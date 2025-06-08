import { v4 as uuidv4 } from 'uuid'

/**
 * UUID v4를 생성합니다.
 * @returns {string} 생성된 UUID 문자열
 */
export const generateUUID = (): string => {
    return uuidv4()
}
