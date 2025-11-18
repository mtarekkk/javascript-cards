let names = ['John', 'Alice', 'Bob', 'Eve', 'Charlie', 'Diana', 'Frank', 'Grace', 'Hank', 'Ivy', 'Jack', 'Kathy'];
let ages = [25, 30, 22, 28, 35, 27, 32, 24, 29, 31, 26, 23];
let container = document.createElement('div');
document.body.appendChild(container);
container.style.textAlign = 'center';
function element(names, ages ){
    let card = document.createElement('div');
    let title = document.createElement('h2');
    let age = document.createElement('p');
    let image = document.createElement('img');
    let head = document.createTextNode(names);
    let agecontent = document.createTextNode(ages);
    image.src = '360_F_431647519_usrbQ8Z983hTYe8zgA7t1XVc5fEtqcpa.jpg';
    title.appendChild(head);
    age.appendChild(agecontent);
    card.appendChild(title);
    card.appendChild(age);
    card.appendChild(image);
    card.style.width = '300px';
    image.style.width = '100%';
    card.style.backgroundColor = 'lightgray';
    card.style.margin = '2px';
    card.style.padding = '10px';
    card.style.color = 'black';
    card.style.display = 'inline-block';
    container.appendChild(card);
}
for(let i=0;i<12;i++){
    element(names[i], ages[i]);
}