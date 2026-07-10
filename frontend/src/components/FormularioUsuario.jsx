function FormularioUsuario({
    form,
    setForm,
    roles,
    guardar,
    editando
}) {

    function cambiar(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    return (

        <div className="formulario">

            <h2>

                {editando ? "Editar Usuario" : "Registrar Usuario"}

            </h2>

            <select

                name="rol_id"

                value={form.rol_id}

                onChange={cambiar}

            >

                {

                    roles.map(r => (

                        <option

                            key={r.id}

                            value={r.id}

                        >

                            {r.nombre}

                        </option>

                    ))

                }

            </select>

            <input

                type="text"

                name="nombre"

                placeholder="Nombre"

                value={form.nombre}

                onChange={cambiar}

            />

            <input

                type="text"

                name="apePaterno"

                placeholder="Apellido Paterno"

                value={form.apePaterno}

                onChange={cambiar}

            />

            <input

                type="text"

                name="apeMaterno"

                placeholder="Apellido Materno"

                value={form.apeMaterno}

                onChange={cambiar}

            />

            <input

                type="text"

                name="user"

                placeholder="Usuario"

                value={form.user}

                onChange={cambiar}

            />

            <input

                type="password"

                name="password"

                placeholder={
                    editando
                        ? "Nueva contraseña (opcional)"
                        : "Contraseña"
                }

                value={form.password}

                onChange={cambiar}

            />

            <button onClick={guardar}>

                {editando ? "Actualizar" : "Guardar"}

            </button>

        </div>

    );

}

export default FormularioUsuario;