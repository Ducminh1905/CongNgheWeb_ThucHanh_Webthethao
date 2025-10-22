document.addEventListener('DOMContentLoaded', () => {
    // ===========================================
    // 1. KHAI BÁO BIẾN DOM
    // ===========================================
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    // Lấy tất cả các mục dự đoán/sản phẩm
    const products = document.querySelectorAll('#product-list .product'); 
    
    // Nút và section của form thêm dự đoán
    const toggleAddFormBtn = document.getElementById('toggle-add-form-btn');
    const addPredictionSection = document.getElementById('add-prediction-section');
    
    // Form thêm mới (để xử lý sự kiện submit)
    const addPredictionForm = document.getElementById('add-prediction-form');


    // ===========================================
    // 2. CHỨC NĂNG TÌM KIẾM/LỌC DỰ ĐOÁN (Bài tập 3)
    // ===========================================

    /**
     * Hàm thực hiện lọc danh sách dự đoán dựa trên từ khóa
     * @param {string} keyword - Từ khóa tìm kiếm
     */
    const filterPredictions = (keyword) => {
        const lowerCaseKeyword = keyword.toLowerCase().trim();

        products.forEach(product => {
            // Lấy nội dung từ phần tử có class .product-name bên trong mỗi article
            const nameElement = product.querySelector('.product-name');
            let productName = '';
            
            if (nameElement) {
                // Lấy tên trận đấu và chuyển về chữ thường để so sánh
                productName = nameElement.textContent.toLowerCase();
            }

            // Kiểm tra nếu tên sản phẩm chứa từ khóa (so sánh không phân biệt hoa thường)
            if (productName.includes(lowerCaseKeyword) || lowerCaseKeyword === '') {
                // Hiển thị sản phẩm (dùng 'block' hoặc 'flex' tùy thuộc vào layout ban đầu)
                product.style.display = 'block'; 
            } else {
                // Ẩn sản phẩm
                product.style.display = 'none';
            }
        });
    };

    // Gắn sự kiện Click cho nút Tìm kiếm
    searchBtn.addEventListener('click', () => {
        filterPredictions(searchInput.value);
    });

    // Gắn sự kiện Keyup cho ô nhập liệu (tìm kiếm tức thì)
    searchInput.addEventListener('keyup', () => {
        filterPredictions(searchInput.value); 
    });


    // ===========================================
    // 3. CHỨC NĂNG ẨN/HIỆN FORM (Bài tập 3)
    // ===========================================

    // Gắn sự kiện Click cho nút "Thêm Dự đoán" (Toggle)
    toggleAddFormBtn.addEventListener('click', () => {
        // Sử dụng classList.toggle để thêm/xóa class 'hidden'
        addPredictionSection.classList.toggle('hidden');

        // Cập nhật nội dung nút
        if (addPredictionSection.classList.contains('hidden')) {
            toggleAddFormBtn.textContent = 'Thêm Dự đoán';
        } else {
            toggleAddFormBtn.textContent = 'Ẩn Form Thêm';
        }
    });


    // ===========================================
    // 4. XỬ LÝ SUBMIT FORM (MINH HỌA)
    // ===========================================

    addPredictionForm.addEventListener('submit', (event) => {
        // Ngăn chặn hành vi mặc định của form (tránh tải lại trang)
        event.preventDefault(); 
        
        // Lấy dữ liệu (minh họa)
        const matchName = document.getElementById('match-name').value;

        // Thông báo (thay cho việc gửi dữ liệu thực tế)
        console.log(`Dự đoán mới đã được gửi đi: ${matchName}`);
        alert(`Đã gửi dự đoán cho trận đấu: ${matchName}. Cảm ơn bạn!`);

        // Reset form và ẩn nó đi
        addPredictionForm.reset();
        addPredictionSection.classList.add('hidden');
        toggleAddFormBtn.textContent = 'Thêm Dự đoán';
    });

});