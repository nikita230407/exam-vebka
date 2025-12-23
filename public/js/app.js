
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        window.location.href = 'admin.html';
    });
}


const addForm = document.getElementById('add-form');
if (addForm) {
    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
    
        const title = document.getElementById('title').value;
        const desc = document.getElementById('desc').value;

  
        const tbody = document.getElementById('table-body');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${title}</td>
            <td>${desc}</td>
            <td><button class="delete-btn" onclick="this.closest('tr').remove()">X</button></td>
        `;
        tbody.appendChild(row);

   
        e.target.reset();
        alert('Успешно добавлено!');
    });
}


const catalogContainer = document.getElementById('catalog-container');
if (catalogContainer) {
 
    const items = [
        { 
            name: "Поставить пломбу", 
            price: "1000 руб.", 
            img: "" 
        },
        { 
            name: "Вырвать зуб", 
            price: "2500 руб.", 
            img: "" 
        },
        { 
            name: "Вылечить кариес", 
            price: "5000 руб.", 
            img: "" 
        },
        { 
            name: "Поменять челюсть", 
            price: "99999 руб.", 
            img: "" 
        },
    ];

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
  
        card.innerHTML = `
            <div class="card-img">
                <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="card-body">
                <div class="card-title">${item.name}</div>
                <div class="card-price">${item.price}</div>
            </div>
        `;
        catalogContainer.appendChild(card);
    });
}