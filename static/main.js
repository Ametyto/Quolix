document.getElementById("navmain").click();
document.getElementById("minnavmain").click();
function scrollOff(){
    document.body.style.overflowY = "hidden";
}
function scrollOn(){
    document.body.style.overflowY = "scroll";
}
function pageChange(event, page){
    var cont, link;
    cont = document.getElementsByClassName('st');
    for (let i = 0; i < cont.length; i++){
        cont[i].style.display = 'none';
    }
    link = document.getElementsByClassName('navin');
    for (let i = 0; i < link.length; i++){
        link[i].className = link[i].className.replace(' active', '');
    }
    document.getElementById(page).style.display = 'block';
    event.currentTarget.className += ' active';
}
function pageMinChange(event, page){
    var cont, link;
    cont = document.getElementsByClassName('minst');
    for (let i = 0; i < cont.length; i++){
        cont[i].style.display = 'none';
    }
    link = document.getElementsByClassName('minnavin');
    for (let i = 0; i < link.length; i++){
        link[i].className = link[i].className.replace(' active', '');
    }
    document.getElementById(page).style.display = 'block';
    event.currentTarget.className += ' active';
}
function edit(event, page){
    var cont, link;
    cont = document.getElementsByClassName('minst');
}