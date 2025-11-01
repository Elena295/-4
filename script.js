const API_BASE = 'http://cameras.asmart-dev.ru/api/';

async function loadData() {
    const endpoint = document.getElementById('endpoint').value;
    const page = document.getElementById('page').value || 1;
    const per_page = document.getElementById('per_page').value || 5;
    
    hideError();

    try {
        let url = `${API_BASE}index.php?endpoint=${endpoint}`;
        
        if (endpoint !== 'banners') {
            url += `&page=${page}&per_page=${per_page}`;
        }

        const response = await fetch(url);
        const data = await response.json();

        if (!data.success) throw new Error(data.error || 'Ошибка API');

        displayData(data, endpoint);
        
    } catch (error) {
        showError('Ошибка загрузки: ' + error.message);
    }
}

function displayData(data, endpoint) {
    const resultDiv = document.getElementById('result');
    const paginationDiv = document.getElementById('pagination');
    
    resultDiv.innerHTML = '';
    paginationDiv.innerHTML = '';

    if (endpoint === 'news') {
        resultDiv.innerHTML = `<h3>Новости (${data.data.length})</h3>`;
        data.data.forEach(item => {
            resultDiv.innerHTML += `
                <div class="item">
                    <h4>${item.title}</h4>
                    <img src="${item.image_url}" alt="${item.title}" 
                         onerror="this.src='https://via.placeholder.com/800x600/666666/ffffff?text=Image+Error'">
                    <p>${item.short_text}</p>
                    <small>ID: ${item.id}</small>
                </div>
            `;
        });

        if (data.pagination) {
            paginationDiv.innerHTML = `
                <p>Страница ${data.pagination.current_page} из ${data.pagination.total_pages}</p>
                <button onclick="changePage(${data.pagination.current_page - 1})" ${data.pagination.current_page <= 1 ? 'disabled' : ''}>Назад</button>
                <button onclick="changePage(${data.pagination.current_page + 1})" ${data.pagination.current_page >= data.pagination.total_pages ? 'disabled' : ''}>Вперед</button>
            `;
        }
    }
    else if (endpoint === 'articles') {
        resultDiv.innerHTML = `<h3>Статьи (${data.data.length})</h3>`;
        data.data.forEach(article => {
            resultDiv.innerHTML += `
                <div class="item">
                    <h4>${article.title}</h4>
                    <p>${article.short_text}</p>
                    <small>ID: ${article.id}</small>
                </div>
            `;
        });

        if (data.pagination) {
            paginationDiv.innerHTML = `
                <p>Страница ${data.pagination.current_page} из ${data.pagination.total_pages}</p>
                <button onclick="changePage(${data.pagination.current_page - 1})" ${data.pagination.current_page <= 1 ? 'disabled' : ''}>Назад</button>
                <button onclick="changePage(${data.pagination.current_page + 1})" ${data.pagination.current_page >= data.pagination.total_pages ? 'disabled' : ''}>Вперед</button>
            `;
        }
    }
    else if (endpoint === 'banners') {
        resultDiv.innerHTML = `<h3>Баннеры (${data.data.length})</h3>`;
        data.data.forEach(banner => {
            resultDiv.innerHTML += `
                <div class="item">
                    <img src="${banner.image_url}" alt="Баннер ${banner.id}"
                         onerror="this.src='https://via.placeholder.com/1200x400/666666/ffffff?text=Banner+Error'">
                    <p><strong>Баннер #${banner.id}</strong></p>
                    <a href="${banner.link}" target="_blank">Перейти по ссылке</a>
                </div>
            `;
        });
    }
}

function changePage(newPage) {
    document.getElementById('page').value = newPage;
    loadData();
}

function showError(message) {
    document.getElementById('error').innerHTML = message;
    document.getElementById('error').style.display = 'block';
}

function hideError() {
    document.getElementById('error').style.display = 'none';
}

// Загружаем при старте
loadData();