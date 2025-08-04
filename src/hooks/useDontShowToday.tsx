
/**
 * @param {string} name 가져올 쿠키의 이름
 * @returns {string | null} 쿠키 값 또는 없으면 null
 */
export const getCookie = (name: string): string | null => {
    if (typeof document !== 'undefined') {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
    }
    return null; // document가 없거나 쿠키를 찾지 못하면 null 반환
};

/**
 * @param {string} name 설정할 쿠키의 이름
 * @param {string} value 쿠키에 저장할 값
 */
export const setCookieUntilMidnight = (name: string, value: string) => {
    if (typeof document !== 'undefined') {
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const expires = "expires=" + midnight.toUTCString();
        document.cookie = `${name}=${value};${expires};path=/`;
    }
};