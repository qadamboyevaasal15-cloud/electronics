let orders = [];
let orderCounter = 1;

function showPage(pageName) {
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    document.querySelector(`[data-page="${pageName}"]`)?.classList.add('active');
    
    const section = document.getElementById(pageName);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectService(service) {
    document.querySelectorAll('.service-card').forEach(card => card.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    document.getElementById('deviceType').value = service;
    showPage('order');
}

document.getElementById('repairForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const order = {
        id: 'TF-' + String(orderCounter++).padStart(4, '0'),
        device: document.getElementById('deviceType').value,
        problem: document.getElementById('problem').value,
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        status: 'Qabul qilindi',
        date: new Date().toLocaleDateString()
    };
    
    orders.push(order);
    
    document.getElementById('repairForm').style.display = 'none';
    document.getElementById('orderSuccess').style.display = 'block';
    
    setTimeout(() => {
        document.getElementById('repairForm').reset();
        document.getElementById('repairForm').style.display = 'block';
        document.getElementById('orderSuccess').style.display = 'none';
    }, 5000);
});

function trackOrder() {
    const trackNum = document.getElementById('trackNumber').value;
    const result = document.getElementById('trackResult');
    
    const found = orders.find(o => o.id === trackNum);
    
    if (found) {
        result.style.display = 'block';
        result.innerHTML = `
            <h4>Buyurtma: ${found.id}</h4>
            <p><strong>Qurilma:</strong> ${found.device}</p>
            <p><strong>Muammo:</strong> ${found.problem}</p>
            <p><strong>Holat:</strong> <span style="color: #f59e0b;">${found.status}</span></p>
            <p><strong>Sana:</strong> ${found.date}</p>
        `;
    } else {
        result.style.display = 'block';
        result.innerHTML = '<p style="color: #ef4444;">Buyurtma topilmadi</p>';
    }
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.getAttribute('data-page');
        showPage(page);
    });
});