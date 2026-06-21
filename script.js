let freelancers = [];

function agregarFreelancer() {

    const nombre = document.getElementById("nombre").value;
    const habilidad = document.getElementById("habilidad").value;

    if(nombre === "" || habilidad === ""){
        alert("Complete todos los campos");
        return;
    }

    freelancers.push({
        nombre,
        habilidad
    });

    mostrarFreelancers();

    document.getElementById("nombre").value = "";
    document.getElementById("habilidad").value = "";
}

function mostrarFreelancers() {

    const lista = document.getElementById("listaFreelancers");

    lista.innerHTML = "";

    freelancers.forEach(f => {

        lista.innerHTML += `
            <div class="card">
                <h3>${f.nombre}</h3>
                <p>Servicio: ${f.habilidad}</p>
                <button>Contratar</button>
            </div>
        `;
    });
}
