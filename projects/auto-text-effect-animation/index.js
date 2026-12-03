const contianerEl = document.querySelector(".container");
const careers = ["Youtuber", "Web developer","Freelancer"]
let carrerIndex = 0;
let characterIndex = 0;
updateText()
function updateText(){
characterIndex++;
contianerEl.innerHTML = `<h1>I am a ${careers[carrerIndex].slice(0, characterIndex)}</h1>`

setTimeout(updateText,300)
if(characterIndex === careers[carrerIndex].length){
    carrerIndex++;
    characterIndex=0;
}
if(carrerIndex === 2){
    carrerIndex =0;
}
}
