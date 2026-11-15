function even(num){
    const list=[]
    for (let i=0; i<num.length;i++){
        if (num[i]%2==0){
            list.push(num[i])
        }
    }
    return list
}
array=[2,3,4,5,6]
evenList=even(array)
console.log(array,evenList)