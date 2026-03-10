const reactions = {

"Na+H2O": "Violent reaction! Sodium hydroxide + Hydrogen gas produced.",

"HCl+NaOH": "Neutralization reaction → Salt (NaCl) + Water formed.",

"Fe+Hg": "No significant reaction under normal conditions.",

"HCl+Fe": "Iron reacts with acid → Iron chloride + Hydrogen gas."

};

function mix(){

let a = document.getElementById("chem1").value;
let b = document.getElementById("chem2").value;

let key1 = a+"+"+b;
let key2 = b+"+"+a;

if(reactions[key1]){
document.getElementById("result").innerText = reactions[key1];
}

else if(reactions[key2]){
document.getElementById("result").innerText = reactions[key2];
}

else{
document.getElementById("result").innerText = "No reaction observed.";
}

}