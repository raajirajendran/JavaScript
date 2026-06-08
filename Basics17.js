//Async and await
/*async function myfunction(){
}*/

const demo=async()=>{
    let a=await "hello, welcome"
    console.log(a)
}
console.log(1);
demo();
console.log(2);


async function fallback() {
    try {
        let response = await fakeApiCall();
        console.log("Data received:", response);
    } catch (error) {
        console.error("Error occurred:", error.message);
    }
}

function fakeApiCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Failed to fetch data"));
        }, 1000);
    });
}

fallback();

