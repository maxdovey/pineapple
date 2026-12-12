document.addEventListener('DOMContentLoaded', () => {
    // Get blog image alt tags;
    const wrapper = document.querySelector('.blog__content');
    const images = wrapper?.querySelectorAll('img');
    const processed = new Set();

    images?.forEach((item) => {
        // Skip if this element was already wrapped as a "next" sibling
        if (processed.has(item)) {
            return;
        }

        const next = item.nextElementSibling;

        // Check if next sibling exists and matches the target selector
        if (next && next.matches('img')) {
            const wrapper = document.createElement('div');
            wrapper.classList.add('blog__image-block');

            item.parentNode.insertBefore(wrapper, item);
            wrapper.append(item, next);

            // Mark both as processed so 'next' is skipped on the next iteration
            processed.add(item);
            processed.add(next);
        }
    });

    images?.forEach(item => {
        const alt = item.getAttribute('alt');
		const template = `<span class="image-alt-tag">${alt}</span>`;
        const imageBlock = item.closest('.blog__image-block');

        if (imageBlock) {
             imageBlock.insertAdjacentHTML('beforeend', template);
        } else {
            item.insertAdjacentHTML('afterend', template);
        }
    });

});