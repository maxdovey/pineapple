
document.addEventListener('DOMContentLoaded', () => {
    const tagName = document.location.hash.split('#')[1];
    const tagWrapperElem = document.querySelector('.tag-wrapper');
    const tagNameElem = tagWrapperElem.querySelector('.tag-name');
    tagNameElem.textContent = tagName;
    const hiddenClass ='hidden';
    let updateItemVisibility = false;

    const projectList = document.querySelector('.projects-list');
    const projectItems = document.querySelectorAll('.projects-list > li');
    const uniqueIds = new Set();

    /* 
    * Ensure post items only appear once in the DOM
    * Can appear multiple times if looping through tags
    */
    const uniqueElements = [...projectItems].filter(item => {
        if (!item.id) {
            return true;
        }

        if (uniqueIds.has(item.id)) {
            return false;
        }

        uniqueIds.add(item.id);

        return true;
    });

    /*
    * From the uniqueElements array find a match for posts 
    * which include the tagname
    */
    const filteredElements = () => [...uniqueElements].map(item => {
        const tags = item.querySelectorAll('.tag-items a');
        [...tags].map(subItem => {
            const text = subItem.textContent.toLowerCase();
            if (text.includes(tagName)) {
                item.classList.remove(hiddenClass);
            }
        });
        return item;
    });

    /* 
    * Utility function to add items to the DOM 
    * then show them
    */
    const appendItems = (items) => {
        items.map(item => {
            if (updateItemVisibility) {
                item.classList.remove(hiddenClass);
            }
            projectList.append(item);
        });
    }

    /* Empty the DOM */
    projectList.replaceChildren();

    /* 
    * If a tag exists in the URL params filter posts that match the same tag 
    */
    if (tagName) {
        // show/hide filtered elemens
        appendItems(filteredElements());
        tagWrapperElem.classList.remove(hiddenClass);
    } else {
        updateItemVisibility = true;
        appendItems(uniqueElements);
    }

});