//closures

function outer() {
    let name = "Raji";

    function inner() {
        console.log(name);
    }

    return inner;
}

let result = outer();
result();