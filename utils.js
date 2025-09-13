// Utility functions
function formatDate(dateString) {
            return new Date(dateString).toLocaleDateString('tr-TR');
        }

function formatCurrency(amount) {
            return new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY'
            }
