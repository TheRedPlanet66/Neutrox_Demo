/**
 * Background Pattern Generator
 * Ported from React component to Vanilla JS
 */

const maskClasses = {
    'fade-edges': 'mask-radial-edges',
    'fade-center': 'mask-radial-center',
    'fade-top': 'mask-linear-top',
    'fade-bottom': 'mask-linear-bottom',
    'fade-left': 'mask-linear-left',
    'fade-right': 'mask-linear-right',
    'fade-x': 'mask-linear-x',
    'fade-y': 'mask-linear-y',
    'none': '',
};

function getBgImage(variant, fill, size) {
    switch (variant) {
        case 'dots':
            return `radial-gradient(${fill} 1px, transparent 1px)`;
        case 'grid':
            return `linear-gradient(to right, ${fill} 1px, transparent 1px), linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
        case 'diagonal-stripes':
            return `repeating-linear-gradient(45deg, ${fill}, ${fill} 1px, transparent 1px, transparent ${size}px)`;
        case 'horizontal-lines':
            return `linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
        case 'vertical-lines':
            return `linear-gradient(to right, ${fill} 1px, transparent 1px)`;
        case 'checkerboard':
            return `linear-gradient(45deg, ${fill} 25%, transparent 25%), linear-gradient(-45deg, ${fill} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${fill} 75%), linear-gradient(-45deg, transparent 75%, ${fill} 75%)`;
        default:
            return '';
    }
}

export function createBGPattern(container, {
    variant = 'grid',
    mask = 'none',
    size = 24,
    fill = '#252525',
    opacity = 0.5,
    className = ''
} = {}) {
    if (!container) return;

    const div = document.createElement('div');
    div.classList.add('absolute', 'inset-0', 'z-[-1]', 'size-full', 'pointer-events-none');

    if (className) {
        const classes = className.split(' ');
        div.classList.add(...classes);
    }

    // Apply Mask Class
    if (maskClasses[mask]) {
        div.classList.add(maskClasses[mask]);
    }

    // Apply Background Styles
    div.style.backgroundImage = getBgImage(variant, fill, size);
    div.style.backgroundSize = `${size}px ${size}px`;
    div.style.opacity = opacity;

    // Prepend to container so it sits behind content
    container.insertBefore(div, container.firstChild);
}
