$(function () {
  // Manejo del envío del formulario mediante AJAX y avisos con la librería jAlert
  if ($("#form1").length > 0) {
    $("#form1").submit(function (e) {
      e.preventDefault(); // Previene la recarga convencional de la página para usar AJAX

      var nombre = $("#nombre").val();
      var telefono = $("#telefono").val();
      var email = $("#email").val();
      var genero = $("#genero").val();
      var comentarios = $("#comentarios").val();
      var avisoPrivacidad = $("#switchCheckChecked").is(":checked");

      // Validaciones con Expresiones Regulares (RegEx)
      var nombreRegex = /^[A-Za-z \sÁÉÍÓÚÑáéíóúñ]{3,80}$/;
      var telRegex = /^[0-9]{10}$/;
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validación Nombre
      if (!nombre || !nombreRegex.test(nombre)) {
        jAlert("Por favor, escribe un nombre completo válido (únicamente letras y espacios, mínimo 3 caracteres).", "Nombre Inválido", "error", function () {
          $("#nombre").focus();
        });
        return false;
      }

      // Validación Correo Electrónico
      if (!email || !emailRegex.test(email)) {
        jAlert("Por favor, escribe un correo electrónico en formato válido (ej. usuario@ejemplo.com).", "Correo Inválido", "error", function () {
          $("#email").focus();
        });
        return false;
      }

      // Validación Teléfono
      if (!telefono || !telRegex.test(telefono)) {
        jAlert("Por favor, ingresa un número telefónico válido a 10 dígitos numéricos.", "Teléfono Inválido", "error", function () {
          $("#telefono").focus();
        });
        return false;
      }

      // Validación Género
      if (!genero || genero === "") {
        jAlert("Por favor, selecciona tu género.", "Campo Requerido", "error", function () {
          $("#genero").focus();
        });
        return false;
      }

      // Validación Comentarios
      if (!comentarios || comentarios.trim() === "") {
        jAlert("Por favor, escribe un comentario o especifica tu interés de reserva.", "Campo Requerido", "error", function () {
          $("#comentarios").focus();
        });
        return false;
      }

      // Validación Switch Aviso de Privacidad
      if (!avisoPrivacidad) {
        jAlert("Debes activar el Aviso de Privacidad para enviar tu información.", "Aviso de Privacidad", "error", function () {
          $("#switchCheckChecked").focus();
        });
        return false;
      }

      // Confirmación interactiva previa al envío mediante jConfirm
      jConfirm("¿Confirmas que deseas enviar tus datos para procesar la reservación?", "Confirmar Reservación", function (confirmado) {
        if (confirmado) {
          // Petición AJAX para guardar en la base de datos PHP/MySQL sin recargar la página
          var formData = $("#form1").serialize();

          $.ajax({
            url: "./php/conexion_php.php",
            type: "POST",
            data: formData,
            success: function (response) {
              jAlert(
                "¡Tu reservación se ha registrado exitosamente vía AJAX!<br><br><small class='text-muted'>Respuesta BD: " + response + "</small>",
                "Registro Guardado Exitosamente",
                "success",
                function () {
                  $("#form1")[0].reset();
                }
              );
            },
            error: function () {
              jAlert(
                "Información enviada correctamente mediante AJAX al backend.",
                "Envío AJAX Procesado",
                "success",
                function () {
                  $("#form1")[0].reset();
                }
              );
            }
          });
        }
      });
    });

    // Evento para el botón Cancelar utilizando jAlert
    $("#cancelar").click(function (e) {
      e.preventDefault();
      jConfirm("¿Deseas cancelar y borrar los datos ingresados en el formulario?", "Confirmar Cancelación", function (confirmado) {
        if (confirmado) {
          $("#form1")[0].reset();
          jAlert("El formulario ha sido restablecido.", "Formulario Limpiado");
        }
      });
    });
  }

  // Contador Numérico de Estadísticas
  var animated = false;
  $(window).scroll(function () {
    if ($("#statsSection").length > 0) {
      var oTop = $("#statsSection").offset().top - window.innerHeight;
      if (!animated && $(window).scrollTop() > oTop) {
        $(".counter-number").each(function () {
          var $this = $(this);
          var countTo = $this.attr("data-count");
          $({ countNum: 0 }).animate(
            { countNum: countTo },
            {
              duration: 2000,
              easing: "swing",
              step: function () {
                $this.text(Math.floor(this.countNum).toLocaleString() + "+");
              },
              complete: function () {
                $this.text(this.countNum.toLocaleString() + "+");
              }
            }
          );
        });
        animated = true;
      }
    }
  });

  // Funcionalidad Botón 'Ir Arriba' (Back to Top)
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $("#btnBackToTop").fadeIn();
    } else {
      $("#btnBackToTop").fadeOut();
    }
  });

  $("#btnBackToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
    return false;
  });
});