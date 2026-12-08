$(function () {
  var picker = $('#date-time-picker');

  picker.datetimepicker({
    format: 'YYYY-MM-DD HH:mm',
    useCurrent: false,
    useStrict: true
  });

  var dateTimePicker = picker.data('DateTimePicker');

  $('#open-picker').on('click', function () {
    dateTimePicker.toggle();
  });

  picker[0].addEventListener('click', function (event) {
    if (event.target.closest('.bootstrap-datetimepicker-widget [data-action="selectDay"]:not(.disabled)')) {
      // Let the picker commit the selected day before closing the popup.
      setTimeout(function () {
        dateTimePicker.hide();
      }, 0);
    }
  }, true);
});
