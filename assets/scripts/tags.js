
document.addEventListener('DOMContentLoaded', () => {
    const tagName = document.location.hash.split('#')[1];
    const tagWrapper = document.querySelector('.tag-name');
    tagWrapper.textContent = tagName;

    const projectList = document.querySelector('.projects-list');
    const projectItems = document.querySelectorAll('.projects-list > li');
    const uniqueIds = new Set();

    const uniqueElements = [...projectItems].filter(el => {
        if (!el.id) {
            return true;
        }

        if (uniqueIds.has(el.id)) {
            return false;
        }

        uniqueIds.add(el.id);

        return true;
    });

    projectList.replaceChildren();

    uniqueElements.map(item => {
        item.classList.remove('hidden');
        projectList.append(item);
    });

    console.log(tagName);

});