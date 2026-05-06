
document.addEventListener('DOMContentLoaded', () => {
    const appointmentButton = document.querySelector('.btn-submit');
    
    if (appointmentButton) {
        appointmentButton.addEventListener('click', (e) => {
           
            console.log("Appointment request submitted.");
        });
    }
});