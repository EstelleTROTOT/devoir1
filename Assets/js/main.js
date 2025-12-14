console.log("Le fichier JS est bien lié et fonctionne !");
alert("BONJOUR");

//Exercice 1
let prenom= "Estelle";
let age = 29;
function presentation (prenom, age){
    console.log (`Bonjour ${prenom}, vous avez ${age} ans.`);
}
presentation(prenom, age);

//Exercice 2
let nombreA= 10;
let nombreB= 5;
function addition (nombreA, nombreB){
    console.log (nombreA+nombreB)
}
addition(nombreA,nombreB)

function multiplication (nombreA,nombreB){
    console.log (nombreA*nombreB)
}
multiplication(nombreA,nombreB)

//Exercice 3
let meteo = 30;
if (meteo > 25) {
    console.log("Il fait chaud !");
}

let temperature=18
switch (true){
    case (temperature<= 0):
        console.log(`Il fait vraiment froid!`);
        break;
    case (temperature>0 && temperature<=14):
        console.log (`Il fait froid`);
        break;
    case (temperature>14 && temperature<=20):
        console.log(`Il fait frais, mais ça se réchauffe.`);
    break;
    case(temperature>20):
    console.log(`Il fait bon`);
    break;
    default:
        console.log(`Température non connue`);
}

//Exercice 4
let i= 1;
while(i<=5){
    console.log(i);
    i++;
}

for(i=1; i<=50;i++){
    console.log(i);
}

//Exercice 5
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {   // vérifie si i n'est pas divisible par 2 → impair
        console.log(i);
    }
}

//Exercice 6
function saluer() {
    let nombre = 42; 
    console.log("Bonjour le monde du JavaScript ! Le nombre est " + nombre);
}

saluer();

//Exercice 7
function presenter(nom, ville) {
    console.log(`Je m'appelle ${nom} et j'habite à ${ville}.`);
}

presenter("Estelle", "Paris");
presenter("Michael", "Lyon");
presenter("Alice", "Marseille");

//Exercice 8
let fruits = ["Pomme", "Banane", "Cerise"];
console.log(fruits[1]);  

fruits.push("Kiwi");
console.log(fruits[3]);  

//Exercice 9
let fruit = ["Pomme", "Banane", "Cerise", "Kiwi"];

for (let i = 0; i < fruit.length; i++) {
    console.log(fruit[i]);
}

// Exercice 10
window.addEventListener("DOMContentLoaded", function() {
    let paragraphe = document.getElementById("presentation");
    
    paragraphe.innerHTML += " HELLO !";

    let titre = document.querySelector("h1");
    titre.innerHTML += " ✨ Bienvenue !";
});

//Liste de tâche
window.addEventListener("DOMContentLoaded", function() {

    // 1.
    let tasks = ["Lessive", "Travailler", "Sortir le chien"];

    // 2. 
    const taskList = document.getElementById("taskList");
    const todolist = document.getElementById("todolist");
    const taskInput = document.getElementById("task");

    // 3. 
    function renderTasks() {
        taskList.innerHTML = ""; 
        tasks.forEach((t, index) => {
            const li = document.createElement("li");
            li.textContent = t;

            // 7.
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Supprimer";
            deleteBtn.style.marginLeft = "10px";

            // 8.
            deleteBtn.addEventListener("click", () => {
                removeTask(index);
            });

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }

    // 8. 
    function removeTask(index) {
        tasks.splice(index, 1);
        renderTasks();
    }

    // 9. 
    function addTask(task) {
        tasks.push(task);
        renderTasks();
    }

    // 5. 
    todolist.addEventListener("submit", function(event) {
        event.preventDefault(); // empêcher rechargement page
        const newTask = taskInput.value.trim();
        if (newTask !== "") {
            addTask(newTask);
            taskInput.value = "";
        }
    });

    // 
    renderTasks();
});
