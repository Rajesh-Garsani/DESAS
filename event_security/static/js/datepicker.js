document.addEventListener('DOMContentLoaded', function () {
    const dateField = document.getElementById('id_datetime');

    if (dateField) {
        dateField.addEventListener('change', function () {
            this.blur(); // closes the picker
            console.log('✅ Date selected, picker closed.');
        });
    } else {
        console.log('ℹ️ No datetime field on this page — datepicker skipped.');
    }
});