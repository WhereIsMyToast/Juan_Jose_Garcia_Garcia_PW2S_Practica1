
const chalk = require('chalk');
const EventEmitter = require('events');

class GestorEventos extends EventEmitter {
    constructor() {
        super();

        this.on('nuevoPedido', (datos) => {
            console.log(chalk.yellow("Pedido recivido"));
            this.emit('procesarPago', datos);
        })
        this.on('procesarPago', async (datos) => {
            try {
                console.log(chalk.blue("Procesando pago"))
                const res = await procesarPedido(datos);
                console.log(chalk.green("Pago correcto"));
                this.emit('confirmarPedido', datos);
            } catch (error) {
                console.log(chalk.red("Error en el pago: "), error); 
            }

        })
        this.on('confirmarPedido', (datos) => {
            console.log(chalk.green("Pedido recivido"), datos)
        })
    }
}

function procesarPedido(datos) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let i = Math.random();
            if (i > 0.5) {
                resolve("exito")
            }else{
                reject("error")
            }
        }, 2000)
    })
}

const gestor = new GestorEventos();

const pedido = {
    id: 1,
    cliente: "Juan Jose",
    producto: "Teclado"
};

gestor.emit('nuevoPedido',pedido);