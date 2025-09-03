/* Backend task 1 */
function decimalToBinary(num)
{
    return num.toString(2);
};
function palincheck(start,end)
{
    let result={};
    for(let i=start;i<end;i++)
    {
        let numStr=i.toString();
        let ans=numStr.split('').reverse().join('');
        if(numStr==ans)
        {
            result[i]=decimalToBinary(i);
        }
        else
        {
            result[i]=parseInt(ans,10);
        }
    }
    return result;
};

console.log(palincheck(10,16));