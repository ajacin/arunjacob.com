export const THEME_STORAGE_KEY = 'theme';

// Runs before paint. Dark is the default when nothing is stored, so the site
// is black even if JavaScript fails later.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');r.style.colorScheme='light';}else{r.classList.remove('light');r.classList.add('dark');r.style.colorScheme='dark';}}catch(e){}})();`;
