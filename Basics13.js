//promises

//let promise=new Promise(function(resolve,reject){

//})

//resolve: it marks the promise as fullfilled and gives the result
//reject: it marks the promise as rejected with an error


//then
const mypromise=Promise.resolve("Hello, Welcome to Obsqura")
mypromise.then(message=>{
    console.log(message);
})

//catch
new Promise((resolve, reject) => {
    throw new Error("Something went wrong")    
})
.then(result=>{
    console.log(result);
})
.catch(error=>{
    console.error(error.message);
});

//finally

new Promise((resolve, reject) => {
    setTimeout(()=>resolve("Data loaded"),1000)
})
.then(result=>{
    console.log("success",result);
})
.catch(error=>{
    console.log("Error",error);
})
.finally(()=>{
    console.log("Operation completed");
})





