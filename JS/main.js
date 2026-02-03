const app = {

    data(){
        return{
            CH:'',
            Ing:'',
            Desc:'',
            Nombre:'',
            id:'',
            receta:[
                {ID:'',nombre:'',descripcion:'',ingredientes:[],chef:''}
            ],
            selec: null,
        }
    },

    methods:{
        AgregarING(){
            if(this.Ing.trim() !== ''){
                if(!this.ingT)this.ingT = [];
                this.ingT.push(this.Ing);
                this.Ing = '';
            }
        },

        AgregarReceta(){
            this.receta.push({ID:this.id,nombre:this.Nombre,descripcion:this.Desc,ingredientes:[...this.ingT],chef:this.CH});
            this.Nombre = '';
            this.id = '';
            this.CH = '';
            this.Desc = '';
            this.ingT.splice(0);
        },

        Select(receta){
            this.selec = receta;
        }
    }
}

const app1 = Vue.createApp(app).mount('#lista');