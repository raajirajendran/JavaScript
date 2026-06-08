var marks=Array(6)
var marks=new Array(20,40,35,10,27,100)
var marks=[20,40,35,10,27,100]
console.log(marks[2])
marks[3]=14
console.log(marks)
console.log(marks.length)
marks.push(65)
console.log(marks)
console.log(marks.length)
marks.pop()
console.log(marks)
marks.unshift(12)
console.log(marks)
marks.shift()
console.log(marks)
console.log(marks.indexOf(100))
let submarks=marks.slice(2,5)
console.log(submarks)
var sum=0;
for(let i=0;i<marks.length;i++){
    sum=sum+marks[i]

}
console.log(sum)

let total=marks.reduce((sum,mark)=>sum+mark,0)
console.log(total)


let average=marks.reduce((avg,mark)=>avg+mark/marks.length,0)
console.log(average)


let evenscores=[]
var scores=[12,13,14,16]
for(let i=0; i<scores.length; i++){
    if(scores[i]%2==0){
        evenscores.push(scores[i])
    }
}
console.log("The even scores are :"+evenscores)

let newfilterevenscores=scores.filter(score=>score%2==0)
console.log(newfilterevenscores)


let mappedarray=newfilterevenscores.map(score=>score*3)
console.log(mappedarray)

let totalval=mappedarray.reduce((sum,val)=> sum+val,0)
console.log(totalval)

var scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

let fruits=["Banana","Mango","Guava","Apple"]
console.log(fruits.sort())

console.log(fruits.reverse())
var scores2=[12,3,19,16,14]
console.log(scores2.sort())

console.log(scores2.sort((a,b)=>a-b))
console.log(scores2.sort((a,b)=>b-a))
