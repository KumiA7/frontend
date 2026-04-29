
const sample=[
{title:'Calculus Textbook',category:'Books'},
{title:'Used Laptop',category:'Electronics'}
];
const box=document.getElementById('listings');
if(box){
 function render(items){box.innerHTML=items.map(i=>`<div class="card"><h3>${i.title}</h3><p>${i.category}</p></div>`).join('')}
 render(sample);
}
