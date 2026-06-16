let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Login success");
    } else {
        reject("Login failed");
    }
});
myPromise.then(result => console.log(result)).catch(error => console.log(error));
function fetchData(){
    return new Promise((resolve)=>{
        setTimeout(() =>{
            resolve("Data received");
        },2000);
    })
}
async function getData(){
    let result = await fetchData();
console.log(result);
}
getData()