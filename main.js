var programingLanguages = ['Javascript','PHP','Python'];
console.log(programingLanguages);
console.log(programingLanguages[1]);

programingLanguages.push('C++');
console.log(programingLanguages);

programingLanguages.pop();
console.log(programingLanguages);

programingLanguages.unshift('c#');
console.log(programingLanguages);

programingLanguages.shift();
console.log(programingLanguages);

programingLanguages.splice(0,2,'Ruby');
console.log(programingLanguages);

console.log(Math.random()*5)
console.log(Math.floor(Math.random()*5))


//-------------array destruction------------

var students=["John","Drin"]

var [s1,s2]=students;

console.log(s1);

var places = ["London","|Paris","New York","|Berlin"]

var[firstplace,thirdplace] = places;
console.log(thirdplace)

var numbers = [1,2,3,4,5,6,7,8,9,10]

var[first,second, ...rest]=numbers;

cojnsole.log(first);
cojnsole.log(second);
cojnsole.log(rest);

