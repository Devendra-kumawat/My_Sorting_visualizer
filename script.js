let array = [];
const bars = document.getElementById("bars");
const delay = 150;

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------------- ARRAY GENERATION ---------------- */

function generateRandomArray() {
  bars.innerHTML = "";
  array = [];
  const size = document.getElementById("size").value;

  for (let i = 0; i < size; i++) {
    const val = Math.floor(Math.random() * 90) + 10;
    array.push(val);
    createBar(val);
  }
}

function generateManualArray() {
  bars.innerHTML = "";
  array = [];

  const input = document.getElementById("manualArray").value;
  if (!input) {
    alert("Please enter array values");
    return;
  }

  const values = input.split(",").map(v => Number(v.trim()));
  const size = document.getElementById("size").value;

  if (values.length !== Number(size)) {
    alert("Array size and number of elements must match");
    return;
  }

  for (let val of values) {
    if (isNaN(val)) {
      alert("Invalid number in input");
      return;
    }
    array.push(val);
    createBar(val);
  }
}

function createBar(value) {
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = value * 2 + "px";
  bar.innerText = value;
  bars.appendChild(bar);
}

/* ---------------- SORT HANDLER ---------------- */

async function startSort() {
  const algo = document.getElementById("algorithm").value;

  if (algo === "bubble") await bubbleSort();
  if (algo === "selection") await selectionSort();
  if (algo === "insertion") await insertionSort();
  if (algo === "merge") await mergeSort(0, array.length - 1);
  if (algo === "quick") await quickSort(0, array.length - 1);
  if (algo === "heap") await heapSort();
}

/* ---------------- SORTING ALGORITHMS ---------------- */

/* Bubble Sort */
async function bubbleSort() {
  const b = document.getElementsByClassName("bar");
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        updateBars(b, j, j + 1);
      }
      await sleep(delay);
    }
  }
}

/* Selection Sort */
async function selectionSort() {
  const b = document.getElementsByClassName("bar");
  for (let i = 0; i < array.length; i++) {
    let min = i;
    for (let j = i + 1; j < array.length; j++)
      if (array[j] < array[min]) min = j;

    [array[i], array[min]] = [array[min], array[i]];
    updateBars(b, i, min);
    await sleep(delay);
  }
}

/* Insertion Sort */
async function insertionSort() {
  const b = document.getElementsByClassName("bar");
  for (let i = 1; i < array.length; i++) {
    let key = array[i], j = i - 1;
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      updateSingleBar(b, j + 1);
      j--;
      await sleep(delay);
    }
    array[j + 1] = key;
    updateSingleBar(b, j + 1);
  }
}

/* Merge Sort */
async function mergeSort(l, r) {
  if (l >= r) return;
  const m = Math.floor((l + r) / 2);
  await mergeSort(l, m);
  await mergeSort(m + 1, r);
  await merge(l, m, r);
}

async function merge(l, m, r) {
  let temp = [], i = l, j = m + 1;
  while (i <= m && j <= r)
    temp.push(array[i] < array[j] ? array[i++] : array[j++]);
  while (i <= m) temp.push(array[i++]);
  while (j <= r) temp.push(array[j++]);

  for (let k = l; k <= r; k++) {
    array[k] = temp[k - l];
    updateSingleBar(document.getElementsByClassName("bar"), k);
    await sleep(delay);
  }
}

/* Quick Sort */
async function quickSort(l, r) {
  if (l < r) {
    const p = await partition(l, r);
    await quickSort(l, p - 1);
    await quickSort(p + 1, r);
  }
}

async function partition(l, r) {
  const pivot = array[r];
  let i = l - 1;
  for (let j = l; j < r; j++) {
    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
      updateBars(document.getElementsByClassName("bar"), i, j);
      await sleep(delay);
    }
  }
  [array[i + 1], array[r]] = [array[r], array[i + 1]];
  updateBars(document.getElementsByClassName("bar"), i + 1, r);
  return i + 1;
}

/* Heap Sort */
async function heapSort() {
  const n = array.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--)
    await heapify(n, i);

  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]];
    updateBars(document.getElementsByClassName("bar"), 0, i);
    await heapify(i, 0);
  }
}

async function heapify(n, i) {
  let largest = i, l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && array[l] > array[largest]) largest = l;
  if (r < n && array[r] > array[largest]) largest = r;
  if (largest !== i) {
    [array[i], array[largest]] = [array[largest], array[i]];
    updateBars(document.getElementsByClassName("bar"), i, largest);
    await sleep(delay);
    await heapify(n, largest);
  }
}

/* ---------------- UI HELPERS ---------------- */

function updateBars(b, i, j) {
  b[i].style.height = array[i] * 2 + "px";
  b[j].style.height = array[j] * 2 + "px";
  b[i].innerText = array[i];
  b[j].innerText = array[j];
}

function updateSingleBar(b, i) {
  b[i].style.height = array[i] * 2 + "px";
  b[i].innerText = array[i];
}
