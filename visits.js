// Counts one page view: the page, the country (found by the counter) and the website the visitor came from.
(()=>{
if(self!==top||navigator.webdriver||location.hostname!=='maldamen.github.io')return;
let first=true,from='';
try{first=!sessionStorage.getItem('visit');sessionStorage.setItem('visit','1')}catch(e){}
try{const h=new URL(document.referrer).hostname;if(h!==location.hostname)from=h}catch(e){}
fetch('https://inorganic-chemistry-visits.netlify.app/visit',{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify({page:document.currentScript.dataset.page,first,from})}).catch(()=>{});
})();
