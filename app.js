// # + (0 1 2 3 4 5 6 7 8 9) (B C A D E F) << 6

const changeColorBtn = document.getElementById('changeColorBtn')
const colorText = document.getElementById('color-text')

const arrNum = [0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f']

function changeColor() {
    let colorCode = '#';
    for (let i = 0 ; i < 6 ; i++) {
        const randomIdx = Math.floor(Math.random() * 16);
        colorCode += arrNum[randomIdx];
    }
    return colorCode;
}

changeColorBtn.addEventListener('click' , () => {
    const newColor = changeColor();
    document.body.style.backgroundColor = newColor
    colorText.textContent = newColor
})






