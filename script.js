// Simple CRUD using localStorage
const LS_KEY = "pl_employees_v1";
let employees = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
const empTableBody = document.querySelector("#empTable tbody");
const nameInput = document.getElementById("empName");
const deptInput = document.getElementById("empDept");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
let editId = null;

function saveToStorage(){
  localStorage.setItem(LS_KEY, JSON.stringify(employees));
}

function render(){
  empTableBody.innerHTML = "";
  employees.forEach(emp => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td>
        <button class="action-btn" data-id="${emp.id}">Edit</button>
        <button class="action-btn delete-btn" data-id="${emp.id}">Delete</button>
      </td>`;
    empTableBody.appendChild(tr);
  });
}

function addOrUpdate(){
  const name = nameInput.value.trim();
  const dept = deptInput.value.trim();
  if(!name || !dept){ alert("Provide name and department"); return;}
  if(editId){
    const idx = employees.findIndex(e=>e.id===editId);
    if(idx>-1){
      employees[idx].name = name;
      employees[idx].department = dept;
    }
    editId = null;
    addBtn.textContent = "Add / Update";
  } else {
    employees.push({ id: Date.now().toString(), name, department: dept, created_at: new Date().toISOString() });
  }
  nameInput.value=""; deptInput.value="";
  saveToStorage(); render();
}

empTableBody.addEventListener("click", (e)=>{
  const id = e.target?.dataset?.id;
  if(!id) return;
  if(e.target.textContent === "Edit"){
    const emp = employees.find(x=>x.id===id);
    if(emp){ nameInput.value = emp.name; deptInput.value = emp.department; editId = id; addBtn.textContent = "Save"; }
  } else {
    employees = employees.filter(x=>x.id!==id);
    saveToStorage(); render();
  }
});

addBtn.addEventListener("click", addOrUpdate);
clearBtn.addEventListener("click", ()=>{ if(confirm("Clear all employees?")){ employees=[]; saveToStorage(); render(); } });

render();
