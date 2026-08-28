/* --- Librería jQuery jAlert Personalizada --- */
(function ($) {
  window.jAlert = function (content, title, theme, callback) {
    if (!title) title = "Aviso del Sistema";
    var isError = theme === "error" || theme === "danger";

    $("#jAlertOverlay, .jAlertBox").remove();

    var headerClass = isError ? "jAlertHeader error" : "jAlertHeader";
    var icon = isError ? '<i class="fa-solid fa-circle-xmark me-2"></i>' : '<i class="fa-solid fa-circle-check me-2"></i>';

    var alertHtml =
      '<div id="jAlertOverlay"></div>' +
      '<div class="jAlertBox">' +
      '  <div class="' + headerClass + '">' +
      '    <div>' + icon + title + '</div>' +
      '  </div>' +
      '  <div class="jAlertContent">' + content + '</div>' +
      '  <div class="jAlertFooter">' +
      '    <button type="button" class="jAlertBtn" id="jAlertBtnOk">Aceptar</button>' +
      '  </div>' +
      '</div>';

    $("body").append(alertHtml);

    $("#jAlertOverlay").fadeIn(200);
    $(".jAlertBox").fadeIn(200).addClass("show");

    $("#jAlertBtnOk, #jAlertOverlay").one("click", function () {
      $(".jAlertBox").removeClass("show").fadeOut(150);
      $("#jAlertOverlay").fadeOut(150, function () {
        $("#jAlertOverlay, .jAlertBox").remove();
        if (typeof callback === "function") callback();
      });
    });
  };

  window.jConfirm = function (content, title, callback) {
    if (!title) title = "Confirmación";

    $("#jAlertOverlay, .jAlertBox").remove();

    var alertHtml =
      '<div id="jAlertOverlay"></div>' +
      '<div class="jAlertBox">' +
      '  <div class="jAlertHeader"><i class="fa-solid fa-circle-question me-2"></i>' + title + '</div>' +
      '  <div class="jAlertContent">' + content + '</div>' +
      '  <div class="jAlertFooter">' +
      '    <button type="button" class="jAlertBtn cancel" id="jAlertBtnCancel">Cancelar</button>' +
      '    <button type="button" class="jAlertBtn" id="jAlertBtnConfirm">Confirmar</button>' +
      '  </div>' +
      '</div>';

    $("body").append(alertHtml);

    $("#jAlertOverlay").fadeIn(200);
    $(".jAlertBox").fadeIn(200).addClass("show");

    $("#jAlertBtnConfirm").one("click", function () {
      closeModal(function () {
        if (typeof callback === "function") callback(true);
      });
    });

    $("#jAlertBtnCancel, #jAlertOverlay").one("click", function () {
      closeModal(function () {
        if (typeof callback === "function") callback(false);
      });
    });

    function closeModal(cb) {
      $(".jAlertBox").removeClass("show").fadeOut(150);
      $("#jAlertOverlay").fadeOut(150, function () {
        $("#jAlertOverlay, .jAlertBox").remove();
        if (typeof cb === "function") cb();
      });
    }
  };
})(jQuery);
