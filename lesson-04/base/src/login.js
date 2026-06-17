import { showCatalog } from './catalog.js';


let main;
let section;
let setActiveNav;

export function setupLogin(targetMain, targetSection, onActiveNav) {
    main = targetMain;
    section = targetSection;
    setActiveNav = onActiveNav;

    const form = targetSection.querySelector('form');

    form.addEventListener('submit', (ev => {
        ev.preventDefault();
        const formData = new FormData(ev.target);
        onSubmit([...formData.entries()].reduce((p, [k, v]) => Object.assign(p, { [k]: v }), {}));
    }));

    async function onSubmit(data) {
        const body = JSON.stringify({
            email: data.email,
            password: data.password,
        });

        try {
            const response = await fetch('http://localhost:3030/users/login', {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body
            });
            const result = await response.json();
            if (response.status == 200) {
                sessionStorage.setItem('authToken', result.accessToken);
                sessionStorage.setItem('userId', result._id);
                document.getElementById('user').style.display = 'inline-block';
                document.getElementById('guest').style.display = 'none';

                showCatalog();
            } else {
                alert(result.message);
                throw new Error(result.message);
            }
        } catch (err) {
            console.error(err.message);
        }
    }
}

export function showLogin() {
    setActiveNav('loginLink');
    main.innerHTML = '';
    main.appendChild(section);
}
