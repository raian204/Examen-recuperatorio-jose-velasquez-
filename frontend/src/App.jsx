import { useEffect, useState } from "react";
import "./App.css";
import FormularioUsuario from "./components/FormularioUsuario";
import TablaUsuarios from "./components/TablaUsuarios";

function App() {

    const API = "http://192.168.0.106:8080/api";

    const formularioInicial = {
        rol_id: 1,
        nombre: "",
        apePaterno: "",
        apeMaterno: "",
        user: "",
        password: "",
        estado: "Activo"
    };

    const [usuarios, setUsuarios] = useState([]);
    const [roles, setRoles] = useState([]);
    const [form, setForm] = useState(formularioInicial);
    const [editando, setEditando] = useState(false);
    const [idEditar, setIdEditar] = useState(null);

    useEffect(() => {

        cargarUsuarios();
        cargarRoles();

    }, []);

    function cargarUsuarios() {

        fetch(API + "/usuarios")
            .then(r => r.json())
            .then(setUsuarios);

    }

    function cargarRoles() {

        fetch(API + "/roles")
            .then(r => r.json())
            .then(setRoles);

    }

    function guardar() {

        if (editando) {

            actualizar();

            return;

        }

        fetch(API + "/usuarios", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(form)

        })

            .then(r => r.json())

            .then(() => {

                cargarUsuarios();

                limpiarFormulario();

            });

    }

    function actualizar() {

        fetch(API + "/usuarios?id=" + idEditar, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(form)

        })

            .then(r => r.json())

            .then(() => {

                cargarUsuarios();

                limpiarFormulario();

            });

    }

    function eliminar(id) {

        if (!confirm("¿Eliminar usuario?")) return;

        fetch(API + "/usuarios?id=" + id, {

            method: "DELETE"

        })

            .then(r => r.json())

            .then(() => {

                cargarUsuarios();

            });

    }

    function editar(usuario) {

        setEditando(true);

        setIdEditar(usuario.id);

        setForm({

            rol_id: usuario.rol_id,
            nombre: usuario.nombre,
            apePaterno: usuario.apePaterno,
            apeMaterno: usuario.apeMaterno,
            user: usuario.user,
            password: "",
            estado: usuario.estado

        });

    }

    function limpiarFormulario() {

        setEditando(false);

        setIdEditar(null);

        setForm(formularioInicial);

    }

    return (

        <div className="contenedor">

            <h1>CRUD DE USUARIOS</h1>

            <FormularioUsuario

                form={form}
                setForm={setForm}
                roles={roles}
                guardar={guardar}
                editando={editando}

            />

            <TablaUsuarios

                usuarios={usuarios}
                editar={editar}
                eliminar={eliminar}

            />

        </div>

    );

}

export default App;