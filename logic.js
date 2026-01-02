let list=[];
function additem(){
    let item = document.getElementById("input").value;
    list.push(item);
}
function viewlist(){
    let output = document.getElementById("list");
    let items = list.join("\n");
    console.log(items);
    output.textContent = items;
}
function deleteItem(){
    list.pop();
}
function resetList(){
    list.splice(0);
    console.log('here is reset');
    console.log(list);
}