class todo{
    constructor(task){
        this.task = task;
        this.status = false;
    }
    togglestatus(){
        this.status = !this.status;
    }
};
let list = [];
function additem(){
    let task = document.getElementById("input").value;
    let l1 = new todo(task);
    list.push(l1);
}
function viewlist(){
    let view;
    for(let i = 0; i < list.length;i++){
        view+=list[i].task;
        view += '\n';
    }
    let output = document.getElementById("list");
    output.textContent = view;
}