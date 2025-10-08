const productImages = document.querySelectorAll('.image-slider img');

if (productImages.length > 0) {
    for (let i = 0; i < productImages.length; i++) {
        productImages[i].addEventListener('click', (e) => {
            handleChangeImage(e.target);
        });
    }
}

const handleChangeImage = (elem) => {
    const previosSRC = elem.src;
    // main image 
    document.querySelector('#main_image').src = previosSRC;
};


// color change outline function

const handleColor = (elem)=>{
    const colorsButtons = document.querySelectorAll('.color-btn');
    
    for(let i = 0 ; i < colorsButtons.length ; i++){
        console.log(colorsButtons[i]);
        
        if(colorsButtons[i] == elem){
            if(!colorsButtons[i].classList.contains('active-color')){
                colorsButtons[i].classList.add('active-color');
            }
        }
        else{
            if(colorsButtons[i].classList.contains('active-color')){
                 colorsButtons[i].classList.remove('active-color');
            }
        }
    }
}

// color change of size button
const handleSize = (elem)=>{
    const sizeButtons = document.querySelectorAll('.size-btn');
    for(let i = 0 ; i < sizeButtons.length ; i++){
        
        if(sizeButtons[i] == elem){
            if(!sizeButtons[i].classList.contains('active-size')){
                sizeButtons[i].classList.add('active-size');
            }
        }
        else{
            if(sizeButtons[i].classList.contains('active-size')){
                 sizeButtons[i].classList.remove('active-size');
            }
        }
    }
}

