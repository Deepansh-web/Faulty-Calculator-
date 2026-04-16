let num = parseInt(Math.random()*100);
let count =1;
do{
    let a = parseInt(prompt("enter the nummber between 1 -100 :"));
    if(a === num){
        alert("you guessed it in"+" "+ count+" "+"guesses");
    }
    else if(a <num){
        alert("guess higher !");
    }
    else{
        alert("guess lower ")
    }
    count++;
}while(a == num)