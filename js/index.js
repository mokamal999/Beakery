var burgerToggle = document.getElementById('btn-toggle');
burgerToggle.addEventListener('click',function (){
 const showSideBar = document.querySelector('#sm');
 const iconToggle = document.querySelector('.nav-toggle .menu');
 const iconX = document.querySelector('.nav-toggle .x-menu');
 if (showSideBar.style.display == 'none'){
    showSideBar.style.display = 'flex';
    iconToggle.style.display ='none';
    iconX.style.display = 'inline'
 }else {
    showSideBar.style.display = 'none';
    iconToggle.style.display ='inline';
    iconX.style.display = 'none'
 }
 
 
    
})

