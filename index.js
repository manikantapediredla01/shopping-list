function addItem(){
    const input = document.getElementById("itemInput");
    const itemText =input.value.trim();
    const list =document.getElementById("itemList");
    if(itemText === ""){
        alert("please enter an item");
        return;
}

const li = document.createElement("li");
li.innerHTML =`
    ${itemText}
    <button class="remove-btn" onclick="removeItem(this)">remove </button>`;
     list.appendChild(li);
     input.value="";
}
function removeItem(button){
    const li =button.parentElement;
    li.remove();
}

function clearItems(){
    document.getElementById("itemList").innerHTML="";
}