function displayprod(){
    let products = JSON.parse(localStorage.getItem('products')) || [];
    console.log('Products found:', products);
    
    let container = document.getElementById('products-container');

    if(!container){
        console.log('Container not found');
        return;
    }

    container.innerHTML = '';

    if(products.length === 0){
        container.innerHTML = '<p>No products yet</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span style="display: flex; align-items: center;" class="card-title">
                <img
                src="${product.picture}"
                width="40px"
                height="40px"
                style="margin: 15px;"
                />
                <p>${product.name}</p>
            </span>
            <div class="texts">
                <p><span style="font-weight: bold;">Category:</span> ${product.cat}</p>
                <p><span style="font-weight: bold;">Price:</span> $ ${product.price}</p>
                <p><span style="font-weight: bold;">Desc:</span> ${product.desc}</p>
                <hr>
                <span style="display: flex; align-items: center; justify-content: end; margin-bottom: 10px;">
                    <button class="edit" data-id="${product.id}">
                        <img src="pics/Text.png"/>
                    </button>
                    <button class="remove" data-id="${product.id}">
                        <img src="pics/Link_margin.png"/>
                    </button>
                </span>
            </div>
        `;
        container.appendChild(card);
    });

    document.querySelectorAll('.remove').forEach(btn => {
        btn.addEventListener('click', function(){
            const id = parseInt(this.dataset.id);
            let products = JSON.parse(localStorage.getItem('products')) || [];
            products = products.filter(p => p.id !== id);
            localStorage.setItem('products', JSON.stringify(products));
            displayprod();
        });
    });

    document.querySelectorAll('.edit').forEach(btn => {
        btn.addEventListener('click', function(){
            const id = parseInt(this.dataset.id);
            let products = JSON.parse(localStorage.getItem('products')) || [];
            const product = products.find(p => p.id === id);
            
            localStorage.setItem('editingProduct', JSON.stringify(product));
            window.location.href = "update_prod.html";
        });
    });
}

document.addEventListener('DOMContentLoaded', function(){
    displayprod();
});