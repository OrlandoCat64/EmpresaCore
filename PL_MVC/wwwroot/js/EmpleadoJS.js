console.log("Funciona js")
let empleadoIdSeleccionado = 0;

$(document).ready(function () {
    cargarEmpleados();
});
function cargarEmpleados() {

    $.ajax({
        url: "http://localhost:5285/api/Empleado/GetAllEmpleado",
        type: "GET",
        dataType: "json",

        success: function (response) {

            if (response.correct) {

                let filas = "";

                response.objects.forEach(function (emp) {

                    filas += `
                        <tr>
                            <td>${emp.idEmpleado}</td>
                            <td>${emp.nombre}</td>
                            <td>${emp.edad}</td>
                            <td>${emp.departamento.nombre}</td>

                            <td>
                                <button class="btn btn-warning btn-sm"
                                    onclick="obtenerEmpleadoPorId(${emp.idEmpleado})">
                                    Editar
                                </button>

                                <button class="btn btn-danger btn-sm"
                                    onclick="eliminarEmpleado(${emp.idEmpleado})">
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    `;
                });

                $("#tablaEmpleados").html(filas);

            } else {
                alert(response.errorMessage);
            }
        },

        error: function () {
            alert("Error al cargar empleados");
        }
    });
}
function obtenerEmpleadoPorId(id) {

    $.ajax({
        url: "http://localhost:5285/api/Empleado/GetByIdEmpleado/" + id,
        type: "GET",

        success: function (response) {

            if (response.correct) {

                let emp = response.object;

                empleadoIdSeleccionado = emp.idEmpleado;

                $("#nombre").val(emp.nombre);
                $("#edad").val(emp.edad);
                $("#idDepartamento").val(emp.departamento.idDepartamento);

                $("#modalEmpleado").modal("show");
            }
        }
    });
}
function agregarEmpleado() {

    let empleado = {
        nombre: $("#nombre").val(),
        edad: parseInt($("#edad").val()),
        departamento: {
            idDepartamento: parseInt($("#idDepartamento").val())
        }
    };

    $.ajax({
        url: "http://localhost:5285/api/Empleado/AddEmpleado",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(empleado),
        success: function () {

            alert("Empleado agregado");
            $("#modalEmpleado").modal("hide");
            cargarEmpleados();
        }
    });
}

function actualizarEmpleado() {

    let empleado = {
        idEmpleado: empleadoIdSeleccionado,
        nombre: $("#nombre").val(),
        edad: parseInt($("#edad").val()),
        departamento: {
            idDepartamento: parseInt($("#idDepartamento").val())
        }
    };

    $.ajax({
        url: "http://localhost:5285/api/Empleado/UpdateEmpleado",
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify(empleado),
        success: function () {

            alert("Empleado actualizado");
            $("#modalEmpleado").modal("hide");
            cargarEmpleados();
        }
    });
}


function eliminarEmpleado(id) {

    if (!confirm("¿Eliminar empleado?"))
        return;

    $.ajax({
        url: "http://localhost:5285/api/Empleado/DeleteEmpleado/" + id,
        type: "DELETE",
        success: function () {

            alert("Empleado eliminado");
            cargarEmpleados();
        }
    });
}
function guardarEmpleado() {

    if (empleadoIdSeleccionado == 0) {
        agregarEmpleado();
    } else {
        actualizarEmpleado();
    }
}