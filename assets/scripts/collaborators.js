
document.addEventListener('DOMContentLoaded', () => {
    const collaboratorName = document.location.hash.split('#')[1];
    const collaboratorWrapperElem = document.querySelector('.collaborator-wrapper');
    const collaboratorNameElem = collaboratorWrapperElem.querySelector('.collaborator-name');
    collaboratorNameElem.textContent = collaboratorName?.replaceAll('-',' ');
    const hiddenClass ='hidden';
    let updateItemVisibility = false;

    const projectList = document.querySelector('.projects-list');
    const projectItems = document.querySelectorAll('.projects-list > li');
    const uniqueIds = new Set();

    /* 
    * Ensure post items only appear once in the DOM
    * Can appear multiple times if looping through collaborators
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
    * which include the collaboratorName
    */
    const filteredElements = () => [...uniqueElements].map(item => {
        const collaborators = item.querySelectorAll('.collaborator-items a');
        [...collaborators].map(subItem => {
            const text = subItem.textContent.toLowerCase().replaceAll(' ', '-');
            if (text.includes(collaboratorName)) {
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
    if (collaboratorName) {
        // show/hide filtered elemens
        appendItems(filteredElements());
        collaboratorWrapperElem.classList.remove(hiddenClass);
    } else {
        updateItemVisibility = true;
        appendItems(uniqueElements);
    }
});