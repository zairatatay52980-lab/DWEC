import {defineStore} from 'pinia'
import {ref, computed} from 'vue'

export const useUsuariosStore = defineStore('usuarios', ()=> {
    const usuarios = ref([
        {identificador: 1, contrasenna: '12345'}
        {identificador: 2, contrasenna: '12345'}
    ])
    const totaUsuarios = computed(()=> usuarios.value.length)

    function addUsuario(identificador, contrasenna){
        usuarios.value.push({identificador, contrasenna})
    }
})