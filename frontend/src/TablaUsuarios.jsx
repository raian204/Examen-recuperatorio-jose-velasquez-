function TablaUsuarios({
    usuarios,
    editar,
    eliminar
}) {

    return (

        <table className="tabla">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>Rol</th>
                    <th>Nombre Completo</th>
                    <th>Usuario</th>
                    <th>Estado</th>
                    <th>Acciones</th>

                </tr>

            </thead>

            <tbody>

                {

                    usuarios.length === 0

                        ?

                        (

                            <tr>

                                <td colSpan="6">

                                    No existen usuarios registrados.

                                </td>

                            </tr>

                        )

                        :

                        (

                            usuarios.map(usuario => (

                                <tr key={usuario.id}>

                                    <td>{usuario.id}</td>

                                    <td>{usuario.rol}</td>

                                    <td>

                                        {usuario.nombre}{" "}
                                        {usuario.apePaterno}{" "}
                                        {usuario.apeMaterno}

                                    </td>

                                    <td>

                                        {usuario.user}

                                    </td>

                                    <td>

                                        {usuario.estado}

                                    </td>

                                    <td>

                                        <button
                                            className="btnEditar"
                                            onClick={() => editar(usuario)}
                                        >

                                            Editar

                                        </button>

                                        <button
                                            className="btnEliminar"
                                            onClick={() => eliminar(usuario.id)}
                                        >

                                            Eliminar

                                        </button>

                                    </td>

                                </tr>

                            ))

                        )

                }

            </tbody>

        </table>

    );

}

export default TablaUsuarios;