
//1. BASIC CALCULATOR


function runCalc(){

    const n1 =
    parseFloat(document.getElementById("calc1").value);

    const n2 =
    parseFloat(document.getElementById("calc2").value);

    const op =
    document.querySelector('input[name="op"]:checked').value;

    if(isNaN(n1) || isNaN(n2)){

        alert("Please enter valid numbers.");

        return;
    }

    let result;

    switch(op){

        case "add":
            result = n1 + n2;
            break;

        case "sub":
            result = n1 - n2;
            break;

        case "mul":
            result = n1 * n2;
            break;

        case "div":

            if(n2 === 0){

                alert("Error: Cannot divide by 0");
                return;
            }

            result = n1 / n2;
            break;

        default:
            alert("Invalid operation.");
            return;
    }

    alert(`Calculator Result = ${result}`);
}


//2. FACTORIAL FINDER


function runFactorial(){

    let n =
    parseInt(document.getElementById("factInput").value);

    if(isNaN(n)){

        alert("Please enter a valid integer.");
        return;
    }

    if(n < 0){

        alert("Factorial cannot be negative.");
        return;
    }

    let fact = 1;

    for(let i = 1; i <= n; i++){

        fact *= i;
    }

    alert(`Factorial of ${n} is ${fact}`);
}


//3. FIBONACCI GENERATOR

function runFib(){

    let n =
    parseInt(document.getElementById("fibInput").value);

    if(isNaN(n)){

        alert("Please enter a valid number.");
        return;
    }

    if(n < 0){

        alert("Enter a non-negative number.");
        return;
    }

    let fibSequence = [];

    let a = 0;
    let b = 1;

    for(let i = 0; i < n; i++){

        fibSequence.push(a);

        let temp = a + b;

        a = b;

        b = temp;
    }

    if(n === 0){

        alert("Please enter a number greater than 0.");
        return;
    }

    alert(

`First ${n} Fibonacci Numbers:

${fibSequence.join(", ")}`

    );
}


//4. NUMBER STATS


function runStats(){

    let n1 =
    parseFloat(document.getElementById("s1").value);

    let n2 =
    parseFloat(document.getElementById("s2").value);

    let n3 =
    parseFloat(document.getElementById("s3").value);

    if(isNaN(n1) || isNaN(n2) || isNaN(n3)){

        alert("Please enter all 3 numbers.");
        return;
    }

    let max = Math.max(n1, n2, n3);

    let min = Math.min(n1, n2, n3);

    let range = max - min;

    alert(

`Statistics Result

Maximum = ${max}

Minimum = ${min}

Range = ${range}`

    );
}


//5. MAILING LIST


let subscribers = [];

/* MAIN FUNCTION */

function submitMailingList(){

    const firstName =
    document.getElementById("fName").value.trim();

    const lastName =
    document.getElementById("lName").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const zip =
    document.getElementById("zip").value.trim();

    if(
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        zip === ""
    ){

        alert("Please fill all fields.");

        return;
    }

   
    //NAME VALIDATION
   // ONLY LETTERS
    

    const namePattern =
    /^[A-Za-z]+$/;

    if(
        !namePattern.test(firstName) ||
        !namePattern.test(lastName)
    ){

        alert(
        "Names must contain ONLY letters.\nNo spaces, numbers, or special characters allowed."
        );

        return;
    }

   
    //EMAIL VALIDATION
    //ONLY GMAIL
    

    const gmailPattern =
    /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if(!gmailPattern.test(email)){

        alert(
        "Email must be a valid Gmail address.\nExample: abc@gmail.com"
        );

        return;
    }

 
   //// DUPLICATE EMAIL CHECK
   

    if(subscribers.includes(email.toLowerCase())){

        alert(
        "This email is already subscribed."
        );

        return;
    }

 
   //// ZIP VALIDATION
   

    const zipPattern =
    /^\d{5}$/;

    if(!zipPattern.test(zip)){

        alert(
        "ZIP code must contain exactly 5 digits."
        );

        return;
    }


   // SAVE EMAIL
   

    subscribers.push(email.toLowerCase());


   // DISPLAY SUBSCRIBER
   

    const output = `

    <div style="
        margin-top:15px;
        padding:15px;
        border-radius:10px;
        background:#eff6ff;
        border-left:5px solid #ea580c;
    ">

    <strong>Name:</strong>
    ${firstName} ${lastName}
    <br>

    <strong>Email:</strong>
    ${email}
    <br>

    <strong>ZIP:</strong>
    ${zip}

    </div>

    `;

    document.getElementById("mailingListData").innerHTML += output;


   // SUCCESS MESSAGE
   

    alert(
    "Successfully subscribed to the mailing list!"
    );


   // CLEAR FORM AFTER SUBMIT
   

    document.getElementById("fName").value = "";

    document.getElementById("lName").value = "";

    document.getElementById("email").value = "";

    document.getElementById("zip").value = "";
}