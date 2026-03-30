const menu_books = document.createElement('button');
menu_books.textContent = '+ Книги';
menu_books.style.width = '270px';
menu_books.style.padding = '10px';
menu_books.style.backgroundColor = '#c61f38';
menu_books.style.color = 'white';
menu_books.style.border = 'none';
menu_books.style.borderLeft = '15px solid darkred';
menu_books.style.cursor = 'pointer';
menu_books.style.textAlign = 'left';
menu_books.style.fontSize = '16px';
menu_books.style.margin = '1px';

//отечественные книги
const menu_books_domestic = document.createElement('button');
menu_books_domestic.textContent = 'Отечественные';
menu_books_domestic.style.display = 'none';
menu_books_domestic.style.width = '270px';
menu_books_domestic.style.padding = '10px';
menu_books_domestic.style.backgroundColor = '#c61f38';
menu_books_domestic.style.color = 'white';
menu_books_domestic.style.border = 'none';
menu_books_domestic.style.borderLeft = '15px solid darkred';
menu_books_domestic.style.cursor = 'pointer';
menu_books_domestic.style.textAlign = 'left';
menu_books_domestic.style.fontSize = '16px';
menu_books_domestic.style.margin = '1px';
menu_books_domestic.style.marginLeft = '40px';

//зарубежные книги
const menu_books_foreign = document.createElement('button');
menu_books_foreign.textContent = '+ Зарубежные';
menu_books_foreign.style.display = 'none';
menu_books_foreign.style.width = '270px';
menu_books_foreign.style.padding = '10px';
menu_books_foreign.style.backgroundColor = '#c61f38';
menu_books_foreign.style.color = 'white';
menu_books_foreign.style.border = 'none';
menu_books_foreign.style.borderLeft = '15px solid darkred';
menu_books_foreign.style.cursor = 'pointer';
menu_books_foreign.style.textAlign = 'left';
menu_books_foreign.style.fontSize = '16px';
menu_books_foreign.style.margin = '1px';
menu_books_foreign.style.marginLeft = '40px';
//детективы
const menu_books_foreign_detective = document.createElement('button');
menu_books_foreign_detective.textContent = 'Детективы';
menu_books_foreign_detective.style.display = 'none';
menu_books_foreign_detective.style.width = '270px';
menu_books_foreign_detective.style.padding = '10px';
menu_books_foreign_detective.style.backgroundColor = '#c61f38';
menu_books_foreign_detective.style.color = 'white';
menu_books_foreign_detective.style.border = 'none';
menu_books_foreign_detective.style.borderLeft = '15px solid darkred';
menu_books_foreign_detective.style.cursor = 'pointer';
menu_books_foreign_detective.style.textAlign = 'left';
menu_books_foreign_detective.style.fontSize = '16px';
menu_books_foreign_detective.style.margin = '1px';
menu_books_foreign_detective.style.marginLeft = '80px';
//научная фантастика
const menu_books_foreign_fantasy = document.createElement('button');
menu_books_foreign_fantasy.textContent = 'Научная фантастика';
menu_books_foreign_fantasy.style.display = 'none';
menu_books_foreign_fantasy.style.width = '270px';
menu_books_foreign_fantasy.style.padding = '10px';
menu_books_foreign_fantasy.style.backgroundColor = '#c61f38';
menu_books_foreign_fantasy.style.color = 'white';
menu_books_foreign_fantasy.style.border = 'none';
menu_books_foreign_fantasy.style.borderLeft = '15px solid darkred';
menu_books_foreign_fantasy.style.cursor = 'pointer';
menu_books_foreign_fantasy.style.textAlign = 'left';
menu_books_foreign_fantasy.style.fontSize = '16px';
menu_books_foreign_fantasy.style.margin = '1px';
menu_books_foreign_fantasy.style.marginLeft = '80px';
//исторические
const menu_books_foreign_history = document.createElement('button');
menu_books_foreign_history.textContent = 'Исторические';
menu_books_foreign_history.style.display = 'none';
menu_books_foreign_history.style.width = '270px';
menu_books_foreign_history.style.padding = '10px';
menu_books_foreign_history.style.backgroundColor = '#c61f38';
menu_books_foreign_history.style.color = 'white';
menu_books_foreign_history.style.border = 'none';
menu_books_foreign_history.style.borderLeft = '15px solid darkred';
menu_books_foreign_history.style.cursor = 'pointer';
menu_books_foreign_history.style.textAlign = 'left';
menu_books_foreign_history.style.fontSize = '16px';
menu_books_foreign_history.style.margin = '1px';
menu_books_foreign_history.style.marginLeft = '80px';


//dvd
const menu_dvd = document.createElement('button');
menu_dvd.textContent = '+ DVD';
menu_dvd.style.display = 'block';
menu_dvd.style.width = '270px';
menu_dvd.style.padding = '10px';
menu_dvd.style.backgroundColor = '#c61f38';
menu_dvd.style.color = 'white';
menu_dvd.style.border = 'none';
menu_dvd.style.borderLeft = '15px solid darkred';
menu_dvd.style.cursor = 'pointer';
menu_dvd.style.textAlign = 'left';
menu_dvd.style.fontSize = '16px';
menu_dvd.style.margin = '1px';

const menu_dvd_domestic = document.createElement('button');
menu_dvd_domestic.textContent = '+ Отечественные';
menu_dvd_domestic.style.display = 'none';
menu_dvd_domestic.style.width = '270px';
menu_dvd_domestic.style.padding = '10px';
menu_dvd_domestic.style.backgroundColor = '#c61f38';
menu_dvd_domestic.style.color = 'white';
menu_dvd_domestic.style.border = 'none';
menu_dvd_domestic.style.borderLeft = '15px solid darkred';
menu_dvd_domestic.style.cursor = 'pointer';
menu_dvd_domestic.style.textAlign = 'left';
menu_dvd_domestic.style.fontSize = '16px';
menu_dvd_domestic.style.margin = '1px';
menu_dvd_domestic.style.marginLeft = '40px';

//детективы
const menu_dvd_domestic_detective = document.createElement('button');
menu_dvd_domestic_detective.textContent = 'Детективы';
menu_dvd_domestic_detective.style.display = 'none';
menu_dvd_domestic_detective.style.width = '270px';
menu_dvd_domestic_detective.style.padding = '10px';
menu_dvd_domestic_detective.style.backgroundColor = '#c61f38';
menu_dvd_domestic_detective.style.color = 'white';
menu_dvd_domestic_detective.style.border = 'none';
menu_dvd_domestic_detective.style.borderLeft = '15px solid darkred';
menu_dvd_domestic_detective.style.cursor = 'pointer';
menu_dvd_domestic_detective.style.textAlign = 'left';
menu_dvd_domestic_detective.style.fontSize = '16px';
menu_dvd_domestic_detective.style.margin = '1px';
menu_dvd_domestic_detective.style.marginLeft = '80px';
//научная фантастика
const menu_dvd_domestic_fantasy = document.createElement('button');
menu_dvd_domestic_fantasy.textContent = 'Научная фантастика';
menu_dvd_domestic_fantasy.style.display = 'none';
menu_dvd_domestic_fantasy.style.width = '270px';
menu_dvd_domestic_fantasy.style.padding = '10px';
menu_dvd_domestic_fantasy.style.backgroundColor = '#c61f38';
menu_dvd_domestic_fantasy.style.color = 'white';
menu_dvd_domestic_fantasy.style.border = 'none';
menu_dvd_domestic_fantasy.style.borderLeft = '15px solid darkred';
menu_dvd_domestic_fantasy.style.cursor = 'pointer';
menu_dvd_domestic_fantasy.style.textAlign = 'left';
menu_dvd_domestic_fantasy.style.fontSize = '16px';
menu_dvd_domestic_fantasy.style.margin = '1px';
menu_dvd_domestic_fantasy.style.marginLeft = '80px';
//исторические
const menu_dvd_domestic_history = document.createElement('button');
menu_dvd_domestic_history.textContent = 'Исторические';
menu_dvd_domestic_history.style.display = 'none';
menu_dvd_domestic_history.style.width = '270px';
menu_dvd_domestic_history.style.padding = '10px';
menu_dvd_domestic_history.style.backgroundColor = '#c61f38';
menu_dvd_domestic_history.style.color = 'white';
menu_dvd_domestic_history.style.border = 'none';
menu_dvd_domestic_history.style.borderLeft = '15px solid darkred';
menu_dvd_domestic_history.style.cursor = 'pointer';
menu_dvd_domestic_history.style.textAlign = 'left';
menu_dvd_domestic_history.style.fontSize = '16px';
menu_dvd_domestic_history.style.margin = '1px';
menu_dvd_domestic_history.style.marginLeft = '80px';


//зарубежные
const menu_dvd_foreign = document.createElement('button');
menu_dvd_foreign.textContent = 'Зарубежные';
menu_dvd_foreign.style.display = 'none';
menu_dvd_foreign.style.width = '270px';
menu_dvd_foreign.style.padding = '10px';
menu_dvd_foreign.style.backgroundColor = '#c61f38';
menu_dvd_foreign.style.color = 'white';
menu_dvd_foreign.style.border = 'none';
menu_dvd_foreign.style.borderLeft = '15px solid darkred';
menu_dvd_foreign.style.cursor = 'pointer';
menu_dvd_foreign.style.textAlign = 'left';
menu_dvd_foreign.style.fontSize = '16px';
menu_dvd_foreign.style.margin = '1px';
menu_dvd_foreign.style.marginLeft = '40px';



function books(){
    if(menu_books_domestic.style.display === 'none'
        && menu_books_foreign.style.display === 'none') {
        menu_books_domestic.style.display = 'block';
        menu_books_foreign.style.display = 'block';
        menu_books.textContent = '– Книги';
    } else {
        menu_books_domestic.style.display = 'none';
        menu_books_foreign.style.display = 'none';
        menu_books_foreign_detective.style.display = 'none';
        menu_books_foreign_fantasy.style.display = 'none';
        menu_books_foreign_history.style.display = 'none';
        menu_books.textContent = '+ Книги';
    }
}

function books_foreign(){
    if(menu_books_foreign_detective.style.display === 'none'
        && menu_books_foreign_fantasy.style.display === 'none'
        && menu_books_foreign_history.style.display === 'none'){
        menu_books_foreign_detective.style.display = 'block';
        menu_books_foreign_fantasy.style.display = 'block';
        menu_books_foreign_history.style.display = 'block';
        menu_books_foreign.textContent = '– Зарубежные';
    } else {
        menu_books_foreign_detective.style.display = 'none';
        menu_books_foreign_fantasy.style.display = 'none';
        menu_books_foreign_history.style.display = 'none';
        menu_books_foreign.textContent = '+ Зарубежные';
    }
}

function dvd(){
    if(menu_dvd_domestic.style.display === 'none'
        && menu_dvd_foreign.style.display === 'none') {
        menu_dvd_domestic.style.display = 'block';
        menu_dvd_foreign.style.display = 'block';
        menu_dvd.textContent = '– DVD';
    } else {
        menu_dvd_domestic.style.display = 'none';
        menu_dvd_foreign.style.display = 'none';
        menu_dvd_domestic_detective.style.display = 'none';
        menu_dvd_domestic_fantasy.style.display = 'none';
        menu_dvd_domestic_history.style.display = 'none';
        menu_dvd.textContent = '+ DVD';
    }
}

function dvd_domestic() {
    if (menu_dvd_domestic_detective.style.display === 'none'
        && menu_dvd_domestic_fantasy.style.display === 'none'
        && menu_dvd_domestic_history.style.display === 'none') {
        menu_dvd_domestic_detective.style.display = 'block';
        menu_dvd_domestic_fantasy.style.display = 'block';
        menu_dvd_domestic_history.style.display = 'block';
        menu_dvd_domestic.textContent = '– Отечественные';
    } else {
        menu_dvd_domestic_detective.style.display = 'none';
        menu_dvd_domestic_fantasy.style.display = 'none';
        menu_dvd_domestic_history.style.display = 'none';
        menu_dvd_domestic.textContent = '+ Отечественные';
    }
}

const made_by_emil = document.createElement('p');
made_by_emil.textContent = 'работу выполнил Эмиль';

menu_books.addEventListener('click', books);
menu_books_domestic.addEventListener('click', () => {window.open('https://www.culture.ru/literature/books', '_blank')});
menu_books_foreign.addEventListener('click', books_foreign);
menu_books_foreign_detective.addEventListener('click', () => {window.open('https://www.livelib.ru/genre/%D0%97%D0%B0%D1%80%D1%83%D0%B1%D0%B5%D0%B6%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D1%82%D0%B5%D0%BA%D1%82%D0%B8%D0%B2%D1%8B/best', '_blank')});
menu_books_foreign_fantasy.addEventListener('click', () => {window.open('https://www.livelib.ru/genre/%D0%97%D0%B0%D1%80%D1%83%D0%B1%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F-%D1%84%D0%B0%D0%BD%D1%82%D0%B0%D1%81%D1%82%D0%B8%D0%BA%D0%B0/top', '_blank')});
menu_books_foreign_history.addEventListener('click', () => {window.open('https://www.livelib.ru/selection/1467162-zarubezhnye-istoricheskie-romany', '_blank')});
menu_dvd.addEventListener('click', dvd);
menu_dvd_foreign.addEventListener('click', () => {window.open('https://kino.mail.ru/cinema/all/usa/', '_blank')});
menu_dvd_domestic.addEventListener('click', dvd_domestic);
menu_dvd_domestic_detective.addEventListener('click', () => {window.open('https://kino.mail.ru/cinema/all/rus/detektiv/', '_blank')});
menu_dvd_domestic_fantasy.addEventListener('click', () => {window.open('https://kino.mail.ru/cinema/all/rus/fantastika/', '_blank')});
menu_dvd_domestic_history.addEventListener('click', () => {window.open('https://kino.mail.ru/cinema/all/rus/istoricheskij/', '_blank')});


document.body.appendChild(menu_books);
document.body.appendChild(menu_books_domestic);
document.body.appendChild(menu_books_foreign);
document.body.appendChild(menu_books_foreign_detective);
document.body.appendChild(menu_books_foreign_fantasy);
document.body.appendChild(menu_books_foreign_history);
document.body.appendChild(menu_dvd);
document.body.appendChild(menu_dvd_domestic);
document.body.appendChild(menu_dvd_domestic_detective);
document.body.appendChild(menu_dvd_domestic_fantasy);
document.body.appendChild(menu_dvd_domestic_history);
document.body.appendChild(menu_dvd_foreign);
document.body.appendChild(made_by_emil);


