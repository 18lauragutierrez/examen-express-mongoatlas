const API = "http://localhost:4000/productos";
const tabla = document.getElementById("tabla");
const form = document.getElementById("form");
const btnSubmit = document.getElementById("btn-submit");

let editId = null;

async function cargar() {
    const res = await fetch(API);
    const data = await res.json();

    tabla.innerHTML = "";

    data.forEach(p => {
        tabla.innerHTML += `
        <tr>
            <td><strong>${p.nombre}</strong></td>
            <td>${p.descripcion}</td>
            <td>S/ ${Number(p.precio).toFixed(2)}</td>
            <td>${p.stock}</td>
            <td><span class="badge">${p.categoria}</span></td>
            <td>
                <button class="btn-edit" onclick="editar('${p._id}')">Editar</button>
                <button class="btn-delete" onclick="eliminar('${p._id}')">Eliminar</button>
            </td>
        </tr>`;
    });
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        precio: document.getElementById("precio").value,
        stock: document.getElementById("stock").value,
        categoria: document.getElementById("categoria").value
    };

    if (editId) {
        
        await fetch(`${API}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        editId = null;
        btnSubmit.textContent = "Guardar Producto";
        btnSubmit.style.backgroundColor = "#10b981";
    } else {
        
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    form.reset();
    cargar();
});

async function eliminar(id) {
    if(confirm("¿Estás seguro de eliminar este producto?")) {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        cargar();
    }
}


async function editar(id) {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();

    document.getElementById("nombre").value = p.nombre;
    document.getElementById("descripcion").value = p.descripcion;
    document.getElementById("precio").value = p.precio;
    document.getElementById("stock").value = p.stock;
    document.getElementById("categoria").value = p.categoria;

    editId = id;
    btnSubmit.textContent = "Actualizar Producto";
    btnSubmit.style.backgroundColor = "#3b82f6"; 
}

cargar();