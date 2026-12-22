(()=>{"use strict";
const tour=document.getElementById("realTour");
if(!tour)return;
const layer=tour.querySelector(".real-player"),frame=layer.querySelector("iframe");
function close(){layer.hidden=true;frame.removeAttribute("src");document.getElementById("realTourStart").focus({preventScroll:true});}
document.getElementById("realTourStart").onclick=()=>{layer.hidden=false;frame.src="https://my.matterport.com/show/?m=ijPN7Ua7dMv&ss=695&sr=-.81,1.28&play=1&qs=1&lang=ru";layer.querySelector("button").focus({preventScroll:true});};
layer.querySelector("[data-real-close]").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!layer.hidden)close();});
})();