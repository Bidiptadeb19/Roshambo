var computerPick=0;
var userPick=0;
var userScore=0;
var compScore=0;
var picks=[{display: "🪨"}, {display: "📄"},{display: "✂️" }];
document.querySelector("#rock").addEventListener("click",function(){
	userPick=0;
	document.getElementById("userDisplay").innerHTML="🪨";
    document.getElementById("userDisplay").className = "w-40 h-40 rounded-full bg-orange-400 border-4 border-orange-300 flex items-center justify-center text-6xl";
    computerPick=Math.floor(Math.random()*picks.length);
    document.querySelector("#compDisplay").innerHTML=picks[computerPick].display;
    computerColor();
    scoreDisplay();
});
document.querySelector("#paper").addEventListener("click",function(){
	userPick=1;
	document.getElementById("userDisplay").innerHTML="📄";
	document.getElementById("userDisplay").className = "w-40 h-40 rounded-full bg-indigo-500 border-4 border-indigo-400 flex items-center justify-center text-6xl";
	computerPick=Math.floor(Math.random()*picks.length);
    document.querySelector("#compDisplay").innerHTML=picks[computerPick].display;
    computerColor();
    scoreDisplay();
});
document.querySelector("#scissors").addEventListener("click",function(){
	userPick=2;
	document.getElementById("userDisplay").innerHTML="✂️";
	document.getElementById("userDisplay").className = "w-40 h-40 rounded-full bg-emerald-500 border-4 border-emerald-400 flex items-center justify-center text-6xl";
	computerPick=Math.floor(Math.random()*picks.length);
    document.querySelector("#compDisplay").innerHTML=picks[computerPick].display;
    computerColor();
    scoreDisplay();
});
function computerColor(){
	if(computerPick===0){
		document.getElementById("compDisplay").className = "w-40 h-40 rounded-full bg-orange-400 border-4 border-orange-300 flex items-center justify-center text-6xl";
	}else if(computerPick===1){
		document.getElementById("compDisplay").className = "w-40 h-40 rounded-full bg-indigo-500 border-4 border-indigo-400 flex items-center justify-center text-6xl";
	}else{
		document.getElementById("compDisplay").className = "w-40 h-40 rounded-full bg-emerald-500 border-4 border-emerald-400 flex items-center justify-center text-6xl";
	}
}
function scoreDisplay(){
	if (userPick === computerPick){
          document.getElementById("result").innerHTML="Draw"; 
	}else if (
        (userPick === 0 && computerPick === 2) || 
        (userPick === 1 && computerPick === 0) || 
        (userPick === 2 && computerPick === 1)
    ){
    	document.getElementById("result").innerHTML="You Won";
    	userScore++;
    	document.querySelector(".score1").innerHTML = userScore;

    }else{
          document.getElementById("result").innerHTML="Computer Won";
          compScore++
          document.querySelector(".score2").innerHTML=compScore;
	} 
};

	document.querySelector("#resetScore").addEventListener("click", function() {
    // 1. Reset the logic numbers back to zero
    userScore = 0;
    compScore = 0;
    userPick = 0;
    computerPick = 0;

    // 2. Update the Scoreboard text in the HTML
    document.querySelector(".score1").innerHTML = "0";
    document.querySelector(".score2").innerHTML = "0";

    // 3. Reset the result text
    document.getElementById("result").innerHTML = "Pick a move!";

    // 4. Return the display circles to their original grey/empty state
    const defaultClasses = "w-40 h-40 rounded-full bg-slate-700 border-4 border-slate-500 flex items-center justify-center";
    
    // Reset User Circle
    const userDiv = document.getElementById("userDisplay");
    userDiv.className = defaultClasses;
    userDiv.innerHTML = '<span class="text-slate-500 text-5xl">?</span>';

    // Reset Computer Circle
    const compDiv = document.getElementById("compDisplay");
    compDiv.className = defaultClasses;
    compDiv.innerHTML = '<span class="text-slate-500 text-5xl">?</span>';
});




         
