const obj = {
    name: "Alisher",
    age: 68,
    child:{
        name: "Sobir",
        age: 42,
        child: {
            name: "Tohir",
            age: 25,
            child: {
                name: "Rasul",
                age: 3,  
            }
            
        }
    }
}

function aC(obj) {
    let ages = obj.age || 0;

    if(obj.child) {
        ages += aC(obj.child);

    }
    return ages;
}
console.log("Umumiy yosh: ",aC(obj));

function nC(obj) {
    let names = [obj.name];


    if(obj.child) {
        names.push(...nC(obj.child));
    }

    return names;
}
console.log("Umumiy ismlar: ",nC(obj));


function all(obj) {
    let allNameResults = obj.name;
    let allAgeResults = obj.age;
    let allResults = [`Ismi: ${allNameResults}`  + ` - Yoshi: ${allAgeResults}`];

    if(obj.child) {
        allResults.push(...all(obj.child))
    }
    return allResults;
}
console.log("ALL",all(obj));
