const text = "Welcome to Your shop...";
console.log(text);

let speed = 200 ;
let i=0;
function ani(){
    if(i<text.length){
        document.getElementById("aniText").innerHTML+=text.charAt(i);
        i++;
        console.log(text.charAt(i));
        setTimeout(ani,speed);

    }else{
        setTimeout(()=>{
            document.getElementById("aniText").innerHTML="";
            i = 0;
            ani();
        });
    }
}
ani();