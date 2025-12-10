const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


//1

const names = users.map(u => u.name);

console.log(names);

const name = [];

for (let i = 0; i < users.length; i++) {
  name.push(users[i].name);
}

console.log(name);

//2

const city = users.map(u=>u.city);
console.log(city);

const villes = [];

for (let i = 0; i < users.length; i++) {
  villes.push(users[i].city);
}

console.log(villes);

//3

const id3 = users.find((u=>u.id===3));
console.log(id3);

for(let i=0 ; i<users.length ;i++){
    if(users[i].id===3){
        console.log(users[i]);
    }
}

//4

const plusJeune = users.reduce((min, u) => {
  if (u.age < min.age) {
  return u;
} else {
  return min;
}
});
console.log(plusJeune);

let plusJeunes = users[0];

for (let i = 1; i < users.length; i++) {
  if (users[i].age < plusJeunes.age) {
    plusJeunes = users[i];
  }
}

console.log(plusJeunes);

//5

const plusAge = users.reduce((max,u)=>{
  if(max.age<u.age){
    return u;
  }else {return max}
})
console.log(plusAge);

let plusAges = users[0];

for (let i = 1; i < users.length; i++) {
  if (users[i].age > plusAges.age) {
    plusAges = users[i];
  }
}

console.log(plusAges);

//6

const SCORE = users.reduce((s,u)=>s+u.score,0);
console.log(SCORE);

let sommeScore = 0;

for (let i = 0; i < users.length; i++) {
  sommeScore+=users[i].score;
  
}
console.log(sommeScore);

//7

const moyenne =  users.reduce((s,u)=>s+u.age,0)/users.length;
console.log(moyenne);

let sommeAge= 0;

for (let i = 0; i < users.length; i++) {
  sommeAge+=users[i].age;
  
}
console.log(sommeAge/users.length);

//8

const score_30 = users.every(a=>a.score>30);
console.log(score_30);

for (let i = 0; i < users.length; i++) {
  if(users[i].score<30){
    console.log(false);
    break;
  }
  
}
//9

const agadirs =  users.some(a=>a.city==="Agadir");
console.log(agadirs);

for (let i = 0; i < users.length; i++) {
  if(users[i].city==="Agadir"){
    console.log(true);
    break;
  }
  
}

//10

const ids = users.map(a=>a.id);
console.log(ids);

const id = [];

for (let i = 0; i < users.length; i++) {
  id.push(users[i].id);
}

console.log(id);

//11

const score_50 = users.filter(a=>a.score>50);
console.log(score_50);

const score50 = [];

for (let i = 0; i < users.length; i++) {
  if(users[i].score>50){
    score50.push(users[i]);
  }

}

console.log(score50);

//12

const Marrakech = users.filter(a=>a.city==="Marrakech");
console.log(Marrakech);

const Marrakechs = [];

for (let i = 0; i < users.length; i++) {
  if(users[i].city==="Marrakech"){
    Marrakechs.push(users[i]);
  }

}
console.log(Marrakechs);