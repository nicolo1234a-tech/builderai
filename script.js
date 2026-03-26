function generate(){

let prompt = document.getElementById("prompt").value;

let result = `
<h2>Generated Base</h2>

<p><b>Description:</b> ${prompt}</p>

Features Generated:

* Hidden entrance  
* Redstone alarm system  
* Lockdown security doors  
* Central command hub  
* Vault room  
* Mega storage  
* Farm complex  
* Escape tunnel  
* Anti-Xray camouflage  

<button>Download Schematic</button>

`;

document.getElementById("result").innerHTML = result;

}
