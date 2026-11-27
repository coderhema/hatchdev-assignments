// function getTarget(nums: number[], target: number): Boolean

function checkPalindrome(s: string): Boolean {
    let left = 0;
    let right = s.length -1;
    
    while (left < right){
        if(s[left] !== s[right]){
            return false;
        }else{
            left++;
            right--;
        }
    }
    
}