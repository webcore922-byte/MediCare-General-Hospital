// يمكنك إضافة وظائف تفاعلية هنا مستقبلاً
// مثال: رسالة تأكيد عند إرسال النموذج
document.addEventListener('DOMContentLoaded', () => {
    const appointmentButton = document.querySelector('.btn-submit');
    
    if (appointmentButton) {
        appointmentButton.addEventListener('click', (e) => {
            // كود برمجي لمعالجة البيانات (اختياري)
            console.log("Appointment request submitted.");
        });
    }
});