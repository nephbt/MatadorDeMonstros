new Vue({
    el: '#app',
    data: {
        running: false,
        playerLife: 100,
        monsterLife: 100,
        logs: []
    },
    computed: {
        hasResult() {
            return this.playerLife <= 0 || this.monsterLife <= 0
        }
    },
    methods: {
        attack() {
            const playerDamage = Math.floor(Math.random() * 10) + 1 // min 1 max 10
            this.monsterLife = Math.max(0, this.monsterLife - playerDamage)
            this.registerDamage('Jogador', playerDamage)
            this.monsterAttack()
        },

        spAttack() {
            const playerSpecial = Math.floor(Math.random() * 6) + 15 // min 15 max 20
            this.monsterLife = Math.max(0, this.monsterLife - playerSpecial)
            this.registerDamage('Jogador', playerSpecial)
            this.monsterAttack()
        },

        heal() {
            const heal = Math.floor(Math.random() * 11) + 10 // min 10 max 20
            this.playerLife = Math.max(100, this.playerLife + heal) 
            this.registerHeal(heal)
            this.monsterAttack()
        },

        monsterAttack() {
            const monsterDamage = Math.floor(Math.random() * 16) + 5 // min 5 max 20
            this.playerLife = Math.max(0, this.playerLife - monsterDamage)
            this.registerDamage('Monstro', monsterDamage)
        },

        resetGame() {
            this.playerLife = 100,
            this.monsterLife = 100,
            this.running = true,
            this.logs = []
        },

        registerDamage(autor, valor){
            this.logs.unshift({autor, valor, tipo: `dano${autor}`}) // Tipo aponta para a classe style do css
        },

        registerHeal(valor){
            this.logs.unshift({valor, tipo: 'curaJogador'})
        }

    },
    watch:{
        hasResult(value){
            if (value) this.running = false
        }

    }
})