$("#data-form").on("submit", function (event) {
  event.preventDefault(); // Отменяем стандартное поведение формы

  flag = true;

    fio = $("#fio").val();
    email = $("#mail").val();
    phone = $("#phone").val();
  
      const EMAIL_REGEXP = /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/iu;
      if (!(EMAIL_REGEXP.test(email))) {
          alert("не корректный email");
          flag = false;
      }

      const PHONE_REGEX = /^[\d\+][\d\s\-\(\)]{7,}\d$/;
      if (!(PHONE_REGEX.test(phone))) {
          alert("не корректный номер телефона");
          flag = false;
      }

  // Получаем данные из полей формы
  const data = {
    name: $("#fio").val(),
    email: $("#mail").val(),
    phone: $("#phone").val()
  };


  
  const mainForm = document.getElementById("#data-form");
  const finish = document.getElementById("#finish");

  if (flag == true){
  // Отправляем данные на сервер с помощью AJAX
        $.ajax({
        url: "main.php", // Здесь указываем URL-адрес серверного обработчика
        type: "post",
        data: data,
        success: function (resulte) {
            // Обработка успешной отправки данных
            alert("Данные успешно отправлены!");
            $("#data-form").hide();
            $("#finish").show();
        }
        });
    }
});