/**
 * JavaScripts do Site
 */

/** 
 * Executa o JavaScript somente quando todo o documento HTML está na memória
 */
document.addEventListener('DOMContentLoaded', () => {
    // Chama a função que "gera" o menu principal
    makeMainMenu();
});

/* Template do Menu Principal */
function makeMainMenu() {

    const menuItems = [
        { id: 'index', label: 'Início', icon: 'fa-house', href: 'index.html' },
        { id: 'content', label: 'Conteúdo', icon: 'fa-newspaper', href: 'content.html' },
        { id: 'contact', label: 'Contatos', icon: 'fa-headset', href: 'contact.html' },
        { id: 'about', label: 'Sobre', icon: 'fa-circle-info', href: 'about.html' }
    ];

    const path = window.location.pathname;
    let pageName = path.match(/\/([^\/.]+)\.html/)?.[1] || 'index';
    const nav = document.querySelector('#wrap > nav');

    const mainMenuHTML = menuItems.map(item => {
        const activeClass = (item.id === pageName) ? 'active' : '';
        return `
            <a href="${item.href}" class="${activeClass}" title="${item.label}">
                <i class="fa-solid ${item.icon} fa-fw"></i>
                <span>${item.label}</span>
            </a>
        `;
    }).join('');

    nav.innerHTML = mainMenuHTML;
}