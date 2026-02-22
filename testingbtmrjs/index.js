var productname = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var Discription = document.getElementById("Discription");

var allproduct=[]

function addproduct(){
    var product = {
        name: productname.value,
        price: productPrice.value,
        description: Discription.value
        


    }
    allproduct.push(product);
    display();
    clear();
}

function clear()    {
    productname.value="";
    productPrice.value="";
    Discription.value="";   
}

function display(){
html="";
    for(var i=0; i<allproduct.length;i++){
        html+=`<div class='display'>
        <h2>${allproduct[i].name}</h2>
        <p>${allproduct[i].price}</p>
        <p>${allproduct[i].description}</p>
        </div>`;
      
    }
    //innerHTML is used to add html code in container div
    document.getElementById("container").innerHTML=html;
}
//regex is used to check the pattern of string
//must abc and nothing else
var regex=/^abc$/;
console.log(regex.test("abc"))

// [] list of characters
//must start with abc and can have anything after that
var regex=/^[a-z A-Z0-9]$/;
console.log(regex.test("a"))

//+ means one or more
var regex=/^[a-z A-Z0-9]+$/;
console.log(regex.test("aAllllllllllllllllll 1"))

//* means zero or more
var regex=/^[a-zA-Z0-9]*$/;
console.log(regex.test(""))


// {} means length of string
//must start with abc and can have anything after that but length must be 5
var regex=/^[a-zA-Z0-9]{5}$/;
console.log(regex.test("aA551")) 

//must start with abc and can have anything after that but length must be between 5 and 10
var regex=/^[a-zA-Z0-9]{5,10}$/;
console.log(regex.test("aA1555"))

//must start and end with omar or nada
var regex=/^(omar|nada)$/;
console.log(regex.test("omar"))

//must stard with number and length must be 11
var regex=/^[0-9]{11}$/;
console.log(regex.test("51234567890"))

//must start with 01 and length must be 9 and 0,1 = 11
var regex=/^01[0-9]{9}$/;
console.log(regex.test("01234567890"))

//must start with 01 and length must be 11 and 0,1,2,5
var regex=/^01[0-25][0-9]{11}$/;
console.log(regex.test("01234567895550"))

//must start with 02 and length must be 11 and 0,1,2,5
var regex=/^(20)01[0-25][0-9]{11}$/;
console.log(regex.test("2001234567895550"))

//start with anything and end with anything without @ or # or $ or % or ^ or & or * and " " is not allowed
var regex=/^\w+$/;
console.log(regex.test("01234567890vdspdpSA"))

//any think without number or string
var regex=/^\W+$/;
console.log(regex.test("^@#$%^&*"))

//staer with number and end with number + get any leanth
var regex=/^\d+$/;
console.log(regex.test("01234567898"))

//ANY thing without number
var regex=/^\O+$/;
console.log(regex.test("O"))

//any thing without Space
var regex=/^\S+$/;
console.log(regex.test("OAMR"))

//any thing without b must one caracter
var regex=/^[^b]$/;
console.log(regex.test("a"))

//caswinsensitive (i)
var regex=/^(omar|nada)$/i;
console.log(regex.test("omar"))

//must start with . and end with . and nothing else
var regex=/^\.$/i;
console.log(regex.test("."))

