// admin.js
document.addEventListener('DOMContentLoaded', () => {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const list = document.getElementById('orders-list');
    const daily = document.getElementById('daily-count');

    // Daily count
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.timestamp).toDateString() === today);
    daily.innerHTML = `<p>Today's Orders: ${todayOrders.length}</p>`;

    // List orders
    list.innerHTML = orders.map((o, index) => `
        <div class="order-item">
            <p>Order ID: ${o.id}</p>
            <p>Customer: ${o.name} (${o.phone})</p>
            <p>Address: ${o.address}</p>
            <p>Payment: ${o.paymentMethod}</p>
            <p>Amount: ₹${o.amount}</p>
            <p>Items: ${o.items.map(i => `${i.name} x${i.qty}`).join(', ')}</p>
            <select onchange="updateStatus(${index}, this.value)">
                <option ${o.status === 'Received' ? 'selected' : ''}>Received</option>
                <option ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                <option ${o.status === 'Ready' ? 'selected' : ''}>Ready</option>
                <option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
            </select>
        </div>
    `).join('');

});

function updateStatus(index, status) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders[index].status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
    alert('Status updated');
    // Reload to reflect changes
    location.reload();
}