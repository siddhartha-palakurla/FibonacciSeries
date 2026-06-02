const lowNum = document.getElementById('lowNum').value
const upNum = document.getElementById('upNum').value
const finalResults = document.getElementById('results')

form.addEventListener('submit', (e) =>{
    e.preventDefault();
    function generateFibonacci(n){
        if (n<0)
            return[];
        if (n===0)
            return[0];
        const sequence = [0,1];
        let nextTerm = 1;

        while (nextTerm <=n){
            nextTerm = sequence[sequence.length-1] + sequence [sequence.length-2];
            if (nextTerm <= n){
            sequence.push(nextTerm);}
        }
        return sequence;
    }

    const allFibNums = generateFibonacci(upNum);

    const fibResult =allFibNums.filter(num => num >= lowNum);
     
    if (fibResult.length > 0){
        finalResults.innerHTML = fibResult.join(',')+'<br>';
    } else {
        finalResults.innerHTML = 'No fibonacci numbers';
    }
        
})