

// CUBE generation part
const sizeOfCube = 200;
let scaleOfDivision = 2;


function renderCube(){
    // a_d_counter = 0;
    // w_s_counter = 0;
    
    
    if(document.querySelector(".MyCube")){
        document.querySelector(".MyCube").remove()
    }
    const cube = document.createElement("div");
    cube.classList = `my-[200px] relative w-[${sizeOfCube}px] h-[${sizeOfCube}px] rotate-x-[54.7deg] rotate-z-[45deg] transform-3d transition MyCube bg-red-300`;
    for(let i = 0; i < 6; i++){
        const panel = document.createElement("div");
        if(i == 0){
            //front panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-z-[${-sizeOfCube / scaleOfDivision}px]`;
        }
        if(i == 1){
            //back panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-z-[${sizeOfCube / scaleOfDivision}px]`;
        }
        if(i == 2){
            //left panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-x-[${-sizeOfCube / scaleOfDivision}px] rotate-y-[-90deg]`;
        }
        if(i == 3){
            //right panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-x-[${sizeOfCube / scaleOfDivision}px] rotate-y-[90deg]`;
        }
        if(i == 4){
            //up panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-y-[${sizeOfCube / scaleOfDivision}px] rotate-x-[-90deg]`;
        }
        if(i == 5){
            //down panel
            panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-y-[${-sizeOfCube / scaleOfDivision}px] rotate-x-[-90deg]`;
        }
        
        cube.appendChild(panel);
    }
    document.body.appendChild(cube)
}

renderCube()











    const input = document.getElementById("input");

    function Cube(){
        const inputValue = input.value;
        scaleOfDivision = inputValue;
        renderCube()
    }

    document.querySelectorAll("button[data-key]").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.key;

            const event = new KeyboardEvent("keypress", {
            key: key,
            bubbles: true
            });

            document.dispatchEvent(event);
        });
    });








//  WASD control part

let w_s_counter = 0;
let a_d_counter = 0;

document.addEventListener("keypress", (e)=>{
    const key = e.key;
    const cube = document.querySelector(".MyCube");
    console.log(key);

    if(key == "s"){
        w_s_counter += 1;
        cube.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "w"){
        w_s_counter -= 1;
        cube.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "a"){
        a_d_counter += 1;
        cube.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "d"){
        a_d_counter -= 1;
        cube.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }

    if(key == "q"){
        cube.childNodes.forEach(element => {
        element.style.backgroundColor = `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.2)`;
        });
    }


    if(Number(key)){
        scaleOfDivision = key;
        renderCube()
    }
})


