let array = [];
let container = document.getElementById("array-container");
let delay = 100;

// Utility delay function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate random array
function generateArray() {
    container.innerHTML = "";
    array = [];

    const size = document.getElementById("size").value;

    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 300) + 20;
        array.push(value);

        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value + "px";
        container.appendChild(bar);
    }
}

// Main sort handler
async function sortArray() {
    const algo = document.getElementById("algorithm").value;

    if (algo === "bubble") await bubbleSort();
    if (algo === "selection") await selectionSort();
    if (algo === "insertion") await insertionSort();
}

// Bubble Sort
async function bubbleSort() {
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {

            bars[j].style.background = "red";
            bars[j + 1].style.background = "red";

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];

                bars[j].style.height = array[j] + "px";
                bars[j + 1].style.height = array[j + 1] + "px";
            }

            await sleep(delay);

            bars[j].style.background = "steelblue";
            bars[j + 1].style.background = "steelblue";
        }
    }
}

// Selection Sort
async function selectionSort() {
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        let minIndex = i;
        bars[minIndex].style.background = "red";

        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.background = "yellow";
            await sleep(delay);

            if (array[j] < array[minIndex]) {
                bars[minIndex].style.background = "steelblue";
                minIndex = j;
                bars[minIndex].style.background = "red";
            } else {
                bars[j].style.background = "steelblue";
            }
        }

        [array[i], array[minIndex]] = [array[minIndex], array[i]];
        bars[i].style.height = array[i] + "px";
        bars[minIndex].style.height = array[minIndex] + "px";

        bars[minIndex].style.background = "steelblue";
    }
}

// Insertion Sort
async function insertionSort() {
    const bars = document.getElementsByClassName("bar");

    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        bars[i].style.background = "red";
        await sleep(delay);

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            bars[j + 1].style.height = array[j + 1] + "px";
            bars[j].style.background = "yellow";
            j--;

            await sleep(delay);
        }

        array[j + 1] = key;
        bars[j + 1].style.height = key + "px";

        for (let k = 0; k <= i; k++) {
            bars[k].style.background = "steelblue";
        }
    }
}
