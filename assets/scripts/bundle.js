import { logger } from './utils/logger.js';
import { toggleMode } from './toggleMode.js';

document.addEventListener('DOMContentLoaded', () => {
    logger();
    toggleMode();

    /* 
    * Output the current year to the footer copyright
    */
    const yearEem = document.querySelector('.year__current');
    const currentYear = new Date().getFullYear();
    yearEem.textContent = currentYear;
});