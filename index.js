class Hero {
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    atacar() {
        let attack;

        switch (this.type.toLowerCase()) {
            case "mago":
                attack = "magia";
                break;
            case "guerreiro":
                attack = "espada";
                break;
            case "monge":
                attack = "artes marciais";
                break;
            case "ninja":
                attack = "shuriken";
                break;
            default:
                attack = "um poder desconhecido";
        }

        return `O ${this.type} atacou usando ${attack}`;
    }
}

const hero1 = new Hero("Lucas", 508, "ninja")
console.log(hero1.atacar())

const hero2 = new Hero("Cláudio", 622, "monge")
console.log(hero2.atacar())

const hero3 = new Hero("Fernanda", 103, "xamã")
console.log(hero3.atacar())