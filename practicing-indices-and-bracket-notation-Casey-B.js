//Task 1: Create a multi-dimensional array with nine books and/or movies of your choice.
let mediaArray = [
    ["The Lion King", "The Lion King 2", "Little Mermaid"],
    ["Robin Hood", "Inside Out", "Snow White"],
    ["Silent Hill", "The Conjuring", "Spider Man"]
];
//Task 2: accessing all elements with numbers
for (let i = 0; i < mediaArray.length; i++) {
    for (let j = 0; j < mediaArray[0].length; j++) {
        console.log(mediaArray[i][j]);
    }
}

//Task 3: accessing all elements with variables
for (let row = 0; row < mediaArray.length; row++) {
    for (let column = 0; column < mediaArray[0].length; column++) {
        console.log(mediaArray[row][column]);
    }
}