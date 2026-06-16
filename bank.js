function checkLoan() {

    let name =
        document.getElementById("name").value;

    let age =
        Number(document.getElementById("age").value);

    let income =
        Number(document.getElementById("income").value);

    let creditScore =
        Number(document.getElementById("creditScore").value);

    let existingLoan =
        Number(document.getElementById("existingLoan").value);

    let requestedLoan =
        Number(document.getElementById("requestedLoan").value);

    let employment =
        document.getElementById("employment").value;

    let result =
        document.getElementById("result");

    if(
        !name ||
        !age ||
        !income ||
        !creditScore ||
        !employment
    ){
        result.innerHTML =
            "Please fill all fields";
        return;
    }

    let decision = "";

    if(
        age >= 21 &&
        creditScore >= 750 &&
        income >= 50000 &&
        existingLoan < 200000 &&
        employment !== "unemployed"
    ){
        decision = `
        <h2 style="color:green">
            Loan Approved ✅
        </h2>
        `;
    }

    else if(
        creditScore >= 650 &&
        income >= 30000
    ){
        decision = `
        <h2 style="color:orange">
            Manual Review Required ⚠️
        </h2>
        `;
    }

    else{
        decision = `
        <h2 style="color:red">
            Loan Rejected ❌
        </h2>
        `;
    }

    result.innerHTML = `
        <h3>Customer : ${name}</h3>
        <p>Credit Score : ${creditScore}</p>
        <p>Income : ₹${income}</p>
        <p>Requested Loan : ₹${requestedLoan}</p>
        ${decision}
    `;
}