
let text =document.getElementById("input");
let btn =document.getElementById("btn");
let listContainer =document.getElementById("listContainer");

function handleClick(){
    // New Li Create
    let list = document.createElement("li");
    list.className = "flex items-center gap-5";
        
    // Delete Button Create
    let delet =document.createElement("button");
    delet.innerHTML = '<img src="img/image.png" alt="delete" width="40">' 
    list.innerHTML = input.value

    // List Text & Add Button
    list.appendChild(delet)
    listContainer.appendChild(list)

    // Press Delete & Remove Items
    delet.addEventListener("click", () => {
    listContainer.removeChild(list);
  });
    btn.addEventListener("click", handleClick);
}   
   

 
