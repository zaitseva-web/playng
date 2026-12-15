const buttonSubmit = document.getElementById('btn');
const text = document.getElementById('text');
const list = document.getElementById('list');
const storedText = localStorage.getItem('text');

if (storedText) {
    text.value = storedText;
}

let savedItems = JSON.parse(localStorage.getItem('items')) || [];
function renderItems() {
    list.innerHTML = '';
    savedItems.forEach(function(item) {
        const listItem = document.createElement('li');
        listItem.textContent = item;
        list.appendChild(listItem);
    });
}
buttonSubmit.addEventListener('click', function() {
    localStorage.setItem('text', text.value);
    savedItems.push(text.value);
    localStorage.setItem('items', JSON.stringify(savedItems));
    renderItems();
});
renderItems();
buttonSubmit.addEventListener('click', function() {
    text.value = '';
});