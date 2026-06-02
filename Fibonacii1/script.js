const num = document.getElementById('num').value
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
        for (i=2; i< n; i++){
            const nextTerm = sequence[i-1] + sequence [i-2];
            sequence.push(nextTerm);
        }
        return sequence;
    }
    const fibResult = generateFibonacci(num);
    finalResults.innerHTML = fibResult.join(',')+'<br>';
        
})