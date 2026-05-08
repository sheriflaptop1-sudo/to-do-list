var userInput = document.getElementById("userInput");
var searchInput = document.getElementById("searchInput");
var homeContent = document.getElementById("homeContent");

var allItems = [];

if(localStorage.getItem("alltasks")){
    allItems = JSON.parse(localStorage.getItem("alltasks"));
    displayItems();
}

function displayItems(){
    var cartona = "";
    for(var i = 0; i < allItems.length; i++){
        cartona += `<div
                    class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
                    <p id="itemContent" class="m-0 p-0">Content: ${allItems[i]}</p>
                    <i  onclick = "deleteItem(${i})" class="fa-sharp fa-solid fa-trash"></i>
                    </div>`;
    }
    homeContent.innerHTML = cartona;
}

function addItem() {
    allItems.push(userInput.value);
    localStorage.setItem("alltasks",JSON.stringify(allItems));
    userInput.value = "";
    displayItems()
}

function deleteItem(index){
    allItems.splice(index,1);
    localStorage.setItem("alltasks",JSON.stringify(allItems));
    displayItems();
}

searchInput.addEventListener("input", function(event){
    search(event.target.value);
})

function search(searchValue){
    var kelma = "";
    for(var i = 0; i < allItems.length; i++){
        if(allItems[i].toLowerCase().includes(searchValue.toLowerCase())){
            kelma +=    `<div
                        class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
                        <p id="itemContent" class="m-0 p-0">Content: ${allItems[i].toLowerCase().replace(searchValue.toLowerCase(), `<span class="text-primary">${searchValue.toLowerCase()}</span>`)}</p>
                        <i  onclick = "deleteItem(${i})" class="fa-sharp fa-solid fa-trash"></i>
                        </div>`;
        }
    }
    homeContent.innerHTML = kelma;
}

