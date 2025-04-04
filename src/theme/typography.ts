const fontBase = {
    lineHeight: '1.5',
    letterSpacing: '-0.6px'
}

const typography = {
    fontFamily: "'Pretendard', 'Arial', sans-serif",
    'body-S': {
        fontSize: '12px',
        fontWeight: 400,
        ...fontBase
    },
    'body-M': {
        fontSize: '14px',
        fontWeight: 400,
        ...fontBase
    },
    'body-L': {
        fontSize: '16px',
        fontWeight: 400,
        ...fontBase
    },
    'title-XXS': {
        fontSize: '14px',
        fontWeight: 700,
        ...fontBase
    },
    'title-XS': {
        fontSize: '16px',
        fontWeight: 700,
        ...fontBase
    },
    'title-S': {
        fontSize: '20px',
        fontWeight: 700,
        ...fontBase
    },
    'title-M': {
        fontSize: '24px',
        fontWeight: 700,
        ...fontBase
    },
    'heading-S': {
        fontSize: '32px',
        fontWeight: 700,
        ...fontBase
    },
    'heading-M': {
        fontSize: '36px',
        fontWeight: 700,
        ...fontBase
    },
    'heading-L': {
        fontSize: '40px',
        fontWeight: 900,
        ...fontBase
    }
}

export default typography
