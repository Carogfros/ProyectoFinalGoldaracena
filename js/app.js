let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// SECCIONES
function mostrarSeccion(seccion) {
    document.getElementById("calculadora").style.display = "none";
    document.getElementById("historialSection").style.display = "none";
    document.getElementById(seccion).style.display = "block";
}

// ELEMENTOS
const form = document.getElementById("formNutricional");
const resultado = document.getElementById("resultado");
const historial = document.getElementById("historial");
const borrar = document.getElementById("borrar");

// PRECARGA INTELIGENTE
const ultimo = JSON.parse(localStorage.getItem("ultimoUsuario"));

if (ultimo) {
    document.getElementById("nombre").value = ultimo.nombre;
    document.getElementById("edad").value = ultimo.edad;
    document.getElementById("peso").value = ultimo.peso;
    document.getElementById("altura").value = ultimo.altura;
    document.getElementById("sexo").value = ultimo.sexo;

    setTimeout(() => {
        document.getElementById("actividad").value = ultimo.actividad;
        document.getElementById("objetivo").value = ultimo.objetivo;
    }, 300);

} else {
    document.getElementById("nombre").value = "Juan";
    document.getElementById("edad").value = 25;
    document.getElementById("peso").value = 70;
    document.getElementById("altura").value = 175;
}

// API
obtenerActividad().then(data => {
    const select = document.getElementById("actividad");
    select.innerHTML = `<option value="">Actividad</option>`;
    data.forEach(a => {
        select.innerHTML += `<option value="${a.factor}">${a.nombre}</option>`;
    });
});

obtenerObjetivos().then(data => {
    const select = document.getElementById("objetivo");
    select.innerHTML = `<option value="">Objetivo</option>`;
    data.forEach(o => {
        select.innerHTML += `<option value="${o.tipo}">${o.nombre}</option>`;
    });
});

// AJUSTE OBJETIVO
function ajustarPorObjetivo(calorias, objetivo) {
    if (objetivo === "deficit") return calorias * 0.8;
    if (objetivo === "superavit") return calorias * 1.2;
    return calorias;
}

// RECOMENDACIÓN
function generarRecomendacion(objetivo) {
    if (objetivo === "deficit") {
        return "Déficit calórico: priorizar proteínas, fibra y saciedad.";
    }
    if (objetivo === "superavit") {
        return "Superávit: aumentar calorías progresivamente sin descuidar calidad.";
    }
    return "Mantenimiento: equilibrio y adherencia a largo plazo.";
}

// HISTORIAL
function mostrarHistorial() {
    historial.innerHTML = "";

    if (usuarios.length === 0) {
        historial.innerHTML = "<p>No hay datos aún</p>";
        return;
    }

    usuarios.forEach((u, i) => {
        historial.innerHTML += `
        <div class="tarjeta">
            <strong>${u.nombre}</strong> - ${u.calorias.toFixed(0)} kcal

            <div class="chart-container">
                <canvas id="grafico${i}"></canvas>
            </div>
        </div>
        `;

        new Chart(document.getElementById(`grafico${i}`), {
            type: 'doughnut',
            data: {
                labels: ["P", "G", "C"],
                datasets: [{
                    data: [u.proteinas, u.grasas, u.carbohidratos]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    });
}

// FORM
form.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const edad = +document.getElementById("edad").value;
    const peso = +document.getElementById("peso").value;
    const altura = +document.getElementById("altura").value;
    const sexo = document.getElementById("sexo").value;
    const actividad = +document.getElementById("actividad").value;
    const objetivo = document.getElementById("objetivo").value;

    if (
        nombre.trim() === "" ||
        edad <= 0 ||
        peso <= 0 ||
        altura <= 0 ||
        sexo === "" ||
        isNaN(actividad) ||
        objetivo === ""
    ) {
        Swal.fire("Error", "Completá todos los campos correctamente", "error");
        return;
    }

    const user = new Usuario(nombre, edad, peso, altura, sexo, actividad, objetivo);

    let caloriasBase = user.caloriasBase();
    let calorias = ajustarPorObjetivo(caloriasBase, objetivo);
    let macros = user.macros(calorias);

    const nuevo = { ...user, calorias, ...macros };
    usuarios.push(nuevo);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // GUARDAR ÚLTIMO USUARIO
    localStorage.setItem("ultimoUsuario", JSON.stringify({
        nombre,
        edad,
        peso,
        altura,
        sexo,
        actividad,
        objetivo
    }));

    resultado.innerHTML = `
    <div class="resultado-card card">
        <h3>${nombre}</h3>
        <p>${calorias.toFixed(0)} kcal</p>

        <p>P: ${macros.proteinas.toFixed(1)} g</p>
        <p>G: ${macros.grasas.toFixed(1)} g</p>
        <p>C: ${macros.carbohidratos.toFixed(1)} g</p>

        <div class="chart-container">
            <canvas id="graficoResultado"></canvas>
        </div>

        <p>${generarRecomendacion(objetivo)}</p>
    </div>
    `;

    new Chart(document.getElementById("graficoResultado"), {
        type: 'doughnut',
        data: {
            labels: ["Proteínas", "Grasas", "Carbohidratos"],
            datasets: [{
                data: [macros.proteinas, macros.grasas, macros.carbohidratos]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "bottom" } }
        }
    });

    mostrarHistorial();
    resultado.scrollIntoView({ behavior: "smooth" });
    form.reset();
});

// BORRAR
borrar.addEventListener("click", () => {
    localStorage.clear();
    usuarios = [];
    mostrarHistorial();
});

// INIT
mostrarHistorial();
mostrarSeccion("calculadora");