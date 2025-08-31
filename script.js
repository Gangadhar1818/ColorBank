let a = document.getElementById('area')
function bgcolor(color){
    area.style.background='none';
    area.style.backgroundColor=color;
}
function tcolor(color){
    area.style.color=color;
}
function fontF(text){
    area.style.fontFamily=text;
}
function bgimage(img)
{
    area.style.backgroundImage="URL("+ img+ ")";
    area.style.backgroundSize='cover';
    area.style.backgroundRepeat='no-repeat';
    area.style.backgroundPosition='center';
}

/*document.getElementById('area').style.backgroundImage=`URL("${img}")`; */
