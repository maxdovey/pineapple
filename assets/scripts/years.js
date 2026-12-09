
document.addEventListener('DOMContentLoaded', () => {
    const yearName = document.location.hash.split('#')[1];
    const yearWrapperElem = document.querySelector('.year-wrapper');
    const yearNameElem = yearWrapperElem.querySelector('.year-name');
    yearNameElem.textContent = yearName;
    const hiddenClass ='hidden';
    let updateItemVisibility = false;

    const projectList = document.querySelector('.projects-list');
    const projectItems = document.querySelectorAll('.projects-list > li');
    const uniqueIds = new Set();

    /* 
    * Ensure post items only appear once in the DOM
    * Can appear multiple times if looping through years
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
    * which include the yearName
    */
    const filteredElements = () => [...uniqueElements].map(item => {
        const years = item.querySelectorAll('.year-items a');
        [...years].map(subItem => {
            const text = subItem.textContent.toLowerCase();
            console.log(text.includes(yearName));
            if (text.includes(yearName)) {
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
    if (yearName) {
        // show/hide filtered elemens
        appendItems(filteredElements());
        yearWrapperElem.classList.remove(hiddenClass);
    } else {
        updateItemVisibility = true;
        appendItems(uniqueElements);
    }

});