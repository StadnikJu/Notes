const lengthTitle = 50;
const lengthDescription = 200;
const messageTimeout = 3000;

const model = {
    notes: [],
    isFiltered: false,

    // создаем новый обьек
    addNote(title, description, color){
        const newNote = {
            id: new Date().getTime(),
            title: title,
            description: description,
            color: color,
            isDone: false,
        }
        this.notes.unshift(newNote);
        view.render(this.notes);
    },

    // изменяем checkbos
    changeCheckbox() {
        this.isFiltered = !this.isFiltered;
        view.render(this.notes);
    },

    // удаляем заметку
    deleteNotes(id) {
       this.notes = this.notes.filter((element) => {
            if(element.id === id) {
                return false;
            } else {
                return true;
            }
        });
        view.render(this.notes);
    },

    // добавляем избранное 
    addFavorite(id) {
        this.notes.map((element) => {
            if(element.id === id) {
                element.isDone = !element.isDone;
                return element;
            }
        });
        view.render(this.notes);
    },
}

const view = {
    init() {
        // 1 вызываем функцию
        this.render(model.notes);

        // 2 получаем доступ к нашей форме 
        const form = document.querySelector('form');
        const inputTitle = document.querySelector('.title');
        const inputDescription = document.querySelector('.description');

        // 3 пишем логику для нашей формы 
        // 6 получаю лого об ошибке 
        const error = document.querySelector('.error');
        const done = document.querySelector('.done');
        const warning = document.querySelector('.warning');
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const title = inputTitle.value;
            const description = inputDescription.value;
            // получаем цвет 
            const color = form.elements['color'].value;
            // показываем смс об ошибке
            if(inputTitle.value.length > lengthTitle) {
                error.style.display = "flex";
            } else if(inputDescription.value.length > lengthDescription) {
                warning.style.display = "flex";
            } else {
                done.style.display = "flex";
                controller.addNote(title, description, color);
                inputTitle.value = '';
                inputDescription.value = '';
            }
             setTimeout(() => {
                error.style.display = "none";
                done.style.display = "none";
                warning.style.display = "none";
            }, messageTimeout);
        });

        // 4 получаем доступ к галочке на тексте и меняем иконки
        const checkboxImg = document.querySelector('.checkbox-img');
        checkboxImg.addEventListener('click', (event) => {
            controller.changeCheckbox();
        });

        // 5 получить доступ к иконки удаления и навешиваем обработчик события 
        const ul = document.querySelector('.ul-notes');
        ul.addEventListener('click', (event) => {
            // мусорное ведро
            if(event.target.classList.contains('trash')){
                const id = +event.target.closest("li").id;
                controller.deleteNotes(id);
            } 
            // избранное
            if(event.target.classList.contains('favorite')) {
                const id = +event.target.closest('li').id;
                controller.addFavorite(id);
            }
        }); 
    },

    render(notes) { 
        // 1 Если массив пустой, показывать сообщение о том, что нет заметок
        const p = document.querySelector('.empty-list');
        if(notes.length === 0) {
            p.innerHTML = 'У вас нет еще ни одной заметки. <br> Заполните поля выше и создайте свою первую заметку!';
        } else {
            p.textContent = ''
        }

        // 2 Показывать число заметок
        const counter = document.querySelector('.counter');
        counter.textContent = notes.length;

        // 3 Рисуем li
        const section = document.querySelector('.list-view');
        const ul = document.querySelector('.ul-notes');
        ul.innerHTML = '';
        
        // 5 получаем доступ к галочке и меняем лого 
        const checkboxImg = document.querySelector('.checkbox-img');
        if(model.isFiltered) {
            checkboxImg.setAttribute('src', 'assets/icons/checkbox-active.svg');
        } else {
            checkboxImg.setAttribute('src', 'assets/icons/checkbox-inactive.svg');
        }
        // массив для отображения избранных
        let displayNotes = [];
        if(model.isFiltered){
            displayNotes = notes.filter((element) => {
                return element.isDone === true;
            })
        } else {
            displayNotes = notes;
        }
        displayNotes.forEach((element) => {
            ul.innerHTML += `
               <li class="note" id="${element.id}">
                    <div class="note-header ${element.color}">
                        <p class="note-title">${element.title}</p>
                        <div class="note-btns">
                            <img class="favorite" src="${element.isDone ? "assets/icons/heart-active.svg" : "assets/icons/heart-inactive.svg"}">
                            <img class="trash" src="assets/icons/trash.svg">
                        </div>
                    </div>
                    <div class="note-container">
                        <p class="note-description">${element.description}</p>
                    </div>
                </li>
            ` 
        });

        // 4 Если у нас есть заметки, показывать текст
        const checkbox = document.querySelector('.checkbox');
        checkbox.style.display = notes.length !== 0 ? 'flex' : 'none';
    },
}

const controller = {
    addNote(title, description, color) {
        if(title && title.trim() !== '' && description && description.trim() !== ''){
            model.addNote(title, description, color);
        }
    },

    changeCheckbox() {
        model.changeCheckbox();
    },

    deleteNotes(id) {
        model.deleteNotes(id);
    },

    addFavorite(id) {
        model.addFavorite(id);
    }
}

view.init();