function obtenerActividad() {
    return fetch("data/actividad.json").then(r => r.json());
}

function obtenerObjetivos() {
    return fetch("data/objetivos.json").then(r => r.json());
}