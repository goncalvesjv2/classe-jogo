class Hero {
    constructor(name, age, type) {
        this.name = name
        this.age = age
        this.type = type
    }

    atacar() {
        let ataque = ""

        if(this.type === "mago") {
            ataque = "magia"
        } else if (this.type === "guerreiro") {
            ataque = "espada"
        } else if (this.type === "monge") {
            ataque = "artes marciais"
        } else if (this.type === "ninja") {
            ataque = "shuriken"
        } else {
            ataque = "nada"
        }

        console.log(`O ${this.type} atacou usando ${ataque}`)
    }
}

let joao = new Hero("João", 21, "ninja")
joao.atacar()