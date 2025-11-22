// Agregar dinámicamente un cuarto elemento
$("#lista").append("<li>Contacto</li>");

// Ocultar / mostrar lista
$("#btnToggle").on("click", function() {
    if ($("#lista").is(":visible")) {
        $("#lista").hide();
        $(this).text("Mostrar lista");
    } else {
        $("#lista").show();
        $(this).text("Ocultar lista");
    }
});

// Activar tooltips de Bootstrap
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerList.forEach(tooltip => {
    new bootstrap.Tooltip(tooltip);
});
