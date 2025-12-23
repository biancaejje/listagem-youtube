
const menuItems = document.querySelectorAll('.sidebar a');

menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        // Remove a classe 'active' de todos os itens
        menuItems.forEach(i => i.classList.remove('active'));
            
        // Adiciona a classe 'active' no item clicado
        this.classList.add('active');
    });
});