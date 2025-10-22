document.addEventListener('DOMContentLoaded', () => {
    // ===========================================
    // 1. KHAI BÁO BIẾN DOM
    // ===========================================
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const productList = document.getElementById('product-list'); 
    
    // Hàm tiện ích để lấy lại danh sách dự đoán MỚI nhất (bao gồm cả các mục vừa thêm)
    const getAllProducts = () => document.querySelectorAll('#product-list .product');
    
    // Nút, form và vùng báo lỗi của chức năng Thêm Dự đoán
    const toggleAddFormBtn = document.getElementById('toggle-add-form-btn');
    const cancelAddFormBtn = document.getElementById('cancel-add-form-btn');
    const addPredictionSection = document.getElementById('add-prediction-section');
    const addPredictionForm = document.getElementById('add-prediction-form');
    const errorMessage = document.getElementById('error-message');


    // ===========================================
    // 2. CHỨC NĂNG TÌM KIẾM/LỌC DỰ ĐOÁN (Bài tập 3 & 4)
    // ===========================================

    const filterPredictions = (keyword) => {
        const lowerCaseKeyword = keyword.toLowerCase().trim();
        const productsToFilter = getAllProducts(); 

        productsToFilter.forEach(product => {
            const nameElement = product.querySelector('.product-name');
            let productName = nameElement ? nameElement.textContent.toLowerCase() : '';

            // Hiển thị nếu tên khớp với từ khóa HOẶC từ khóa rỗng (hiện tất cả)
            if (productName.includes(lowerCaseKeyword) || lowerCaseKeyword === '') {
                product.style.display = 'block'; 
            } else {
                product.style.display = 'none';
            }
        });
    };

    // Gắn sự kiện Tìm kiếm
    searchBtn.addEventListener('click', () => filterPredictions(searchInput.value));
    searchInput.addEventListener('keyup', () => filterPredictions(searchInput.value));


    // ===========================================
    // 3. CHỨC NĂNG ẨN/HIỆN FORM & HỦY (Bài tập 3 & 4)
    // ===========================================

    const toggleForm = () => {
        addPredictionSection.classList.toggle('hidden');
        
        if (addPredictionSection.classList.contains('hidden')) {
            toggleAddFormBtn.textContent = 'Thêm Dự đoán';
            errorMessage.style.display = 'none';
        } else {
            toggleAddFormBtn.textContent = 'Ẩn Form Thêm';
        }
    };

    const resetFormAndHide = () => {
        addPredictionForm.reset();
        errorMessage.style.display = 'none';
        toggleForm();
    };

    toggleAddFormBtn.addEventListener('click', toggleForm);
    cancelAddFormBtn.addEventListener('click', resetFormAndHide);


    // ===========================================
    // 4. XỬ LÝ FORM THÊM DỰ ĐOÁN MỚI (Bài tập 4)
    // ===========================================
    
    const displayError = (message) => {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    };
    
    /**
     * Hàm tạo phần tử <article> mới
     * Đã bao gồm tham số 'predictedWinner' để sửa lỗi logic.
     */
    const createNewPredictionElement = (matchName, sportType, winRate, detail, predictedWinner) => {
        const newArticle = document.createElement('article');
        newArticle.className = 'product';
        newArticle.setAttribute('data-sport', sportType);
        
        const rateColor = winRate >= 70 ? 'green' : (winRate >= 50 ? 'orange' : 'red');
        const imagePlaceholder = `https://via.placeholder.com/300x150?text=${sportType.replace(/\s/g, '+')}`;

        newArticle.innerHTML = `
            <h3>${sportType}: Dự đoán Mới</h3>
            <p class="product-name"><strong>Trận đấu:</strong> ${matchName}</p>
            <p><strong>Dự đoán Người thắng:</strong> ${predictedWinner}</p> 
            <p><strong>Phân tích ngắn:</strong> ${detail}</p>
            <p><strong>Tỷ lệ chính xác:</strong> <span style="font-weight: bold; color: ${rateColor};">${winRate}%</span></p>
            <img src="${imagePlaceholder}" alt="Ảnh minh họa ${sportType}">
        `;

        return newArticle;
    };

    addPredictionForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        // Lấy giá trị
        const matchName = document.getElementById('new-match-name').value.trim();
        const sportType = document.getElementById('new-sport-type').value.trim();
        const predictedWinner = document.getElementById('new-predicted-winner').value.trim(); // 🔥 Giá trị mới
        const winRateInput = document.getElementById('new-win-rate').value.trim();
        const detail = document.getElementById('new-prediction-detail').value.trim();
        
        const winRate = Number(winRateInput);

        // Validation dữ liệu
        if (!matchName || !sportType || !predictedWinner) {
            return displayError("Vui lòng nhập đầy đủ Tên Trận Đấu, Môn Thể Thao và Người được dự đoán thắng.");
        }
        
        if (isNaN(winRate) || winRate <= 0 || winRate > 100) {
            return displayError("Tỷ lệ thắng phải là số hợp lệ từ 1 đến 100.");
        }

        if (detail.length < 10) {
            return displayError("Chi tiết dự đoán quá ngắn (tối thiểu 10 ký tự).");
        }

        // Dữ liệu hợp lệ: Tạo phần tử và chèn vào DOM
        errorMessage.style.display = 'none'; 
        
        const newProductElement = createNewPredictionElement(matchName, sportType, winRate, detail, predictedWinner); 

        productList.prepend(newProductElement); 

        // Hoàn tất
        alert(`Dự đoán mới ("${matchName}") đã được thêm thành công và hiển thị trên trang!`);
        resetFormAndHide();
        filterPredictions(searchInput.value); 
    });

});