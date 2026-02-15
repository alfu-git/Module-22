const liCollection = document.getElementsByTagName ('li');
for (let li of liCollection) {
  console.log(li.innerText);
}

const cssChange = document.getElementById('css');
cssChange.innerText = 'Vanilla CSS';

const foodItem = document.getElementsByClassName('food');
for (let food of foodItem) {
  console.log(food.innerText); 
}

const placeList = document.querySelectorAll('#sec3 .place-list .place');
for (let place of placeList) {
  console.log(place.innerText);
}

const spot = document.querySelector('#sec3 .place-list .place');
console.log(spot.innerText);

const h1 = document.getElementById('h1');
h1.style.cssText = 'color: #ffffff; background-color: crimson; padding: 10px; border-radius: 16px;'

const sec1Ul = document.getElementById('sec1-ul');
sec1Ul.classList.add('bg-cadetblue', 'border-radius');

const a = document.querySelector('h2 a');
a.setAttribute('href', 'link');
a.removeAttribute('href');
console.log(a.hasAttribute('href'));
a.setAttribute('href', 'https://www.facebook.com/m.a.faz.495430');

const newFruit = document.createElement('li');
newFruit.innerText = 'apple';
const fruitList = document.getElementById('fruit-list');
fruitList.appendChild(newFruit);


const mainPart = document.getElementById('main-part');

const section = document.createElement('section');
mainPart.appendChild(section);

const h2 = document.createElement('h2');
h2.innerText = 'All Subject';
section.appendChild(h2);

const ul = document.createElement('ul');
section.appendChild(ul);

const li1 = document.createElement('li');
li1.innerText = 'Bangla';
ul.appendChild(li1);

const li2 = document.createElement('li');
li2.innerText = 'English';
ul.appendChild(li2);

const fastFoodSection = document.createElement('section');
mainPart.appendChild(fastFoodSection);
fastFoodSection.innerHTML = `
  <h2>Fast-Food</h2>
  <ul>
    <li>Burger</li>
    <li>Pizza</li>
    <li>Sandwitch</li>
  </ul>
`