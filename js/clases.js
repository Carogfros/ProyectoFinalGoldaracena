class Usuario {
    constructor(nombre, edad, peso, altura, sexo, actividad, objetivo) {
        this.nombre = nombre;
        this.edad = edad;
        this.peso = peso;
        this.altura = altura;
        this.sexo = sexo;
        this.actividad = actividad;
        this.objetivo = objetivo;
    }

    caloriasBase() {
        let tmb = this.sexo === "hombre"
            ? 10 * this.peso + 6.25 * this.altura - 5 * this.edad + 5
            : 10 * this.peso + 6.25 * this.altura - 5 * this.edad - 161;

        return tmb * this.actividad;
    }

    macros(calorias) {
        return {
            proteinas: (calorias * 0.3) / 4,
            grasas: (calorias * 0.25) / 9,
            carbohidratos: (calorias * 0.45) / 4
        };
    }
}