document.addEventListener('DOMContentLoaded', () => {
    // ===========================================
    // 1. KHAI BÁO BIẾN DOM VÀ BIẾN DỮ LIỆU
    // ===========================================
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const productList = document.getElementById('product-list'); 
    
    // Bài tập 5: Mảng lưu trữ tất cả các đối tượng dự đoán.
    let predictions = []; 
    
    // Nút, form và vùng báo lỗi
    const toggleAddFormBtn = document.getElementById('toggle-add-form-btn');
    const cancelAddFormBtn = document.getElementById('cancel-add-form-btn');
    const addPredictionSection = document.getElementById('add-prediction-section');
    const addPredictionForm = document.getElementById('add-prediction-form');
    const errorMessage = document.getElementById('error-message');


    // =========================================================
    // 🔥🔥 ĐOẠN CODE TỰ ĐỘNG XÓA LOCAL STORAGE (CHỈ CHẠY 1 LẦN) 🔥🔥
    // Dùng để khắc phục lỗi lặp dữ liệu trước khi tải dữ liệu mẫu.
    // XÓA 3 DÒNG NÀY SAU KHI CHẠY LẦN ĐẦU TIÊN!
    // =========================================================
    const clearLocalStorageOnce = () => {
        const key = 'predictions';
        if (localStorage.getItem(key)) {
            localStorage.removeItem(key);
            console.log("LocalStorage đã được xóa thành công để khắc phục lỗi lặp dữ liệu.");
        }
    };
    clearLocalStorageOnce(); 
    // =========================================================


    // ===========================================
    // 2. CHỨC NĂNG LOCAL STORAGE & XỬ LÝ DỮ LIỆU (Bài tập 5)
    // ===========================================
    
    // Dữ liệu mẫu ban đầu (5 mục dự đoán)
    const SAMPLE_PREDICTIONS = [
        // MỤC MỚI ĐƯỢC THÊM (LOL)
        { 
            matchName: 'GEN.G vs T1', 
            sportType: 'LOL: Dự đoán Mới', 
            predictedWinner: 'GEN.G win', 
            winRate: 55, 
            detail: 'Hứa hẹn một trận đấu cân tài cân sức. Cơ hội cho GEN.G nhỉnh hơn một chút nhờ phong độ gần đây.' 
        },
        // MỤC MẪU CŨ 1
        { 
            matchName: 'Liverpool vs Manchester United', 
            sportType: 'Bóng đá: Ngoại Hạng Anh', 
            predictedWinner: 'Liverpool thắng 3-1', 
            winRate: 75, 
            detail: 'Liverpool đang có phong độ cao trên sân nhà. MU gặp vấn đề về hàng thủ.' 
        },
        // MỤC MẪU CŨ 2
        { 
            matchName: 'Boston Celtics vs Miami Heat', 
            sportType: 'Bóng rổ: NBA Playoffs', 
            predictedWinner: 'Boston Celtics', 
            winRate: 60, 
            detail: 'Celtics mạnh về tấn công, Heat nổi bật với chiến thuật phòng ngự chặt chẽ.' 
        },
        // MỤC MẪU CŨ 3
        { 
            matchName: 'Novak Djokovic vs Carlos Alcaraz', 
            sportType: 'Tennis: Giải Vô địch Mở rộng', 
            predictedWinner: 'Novak Djokovic', 
            winRate: 65, 
            detail: 'Cuộc đối đầu kinh điển giữa kinh nghiệm và tuổi trẻ.' 
        },
        // MỤC MẪU CŨ 4
        { 
            matchName: 'Man City vs Arsenal', 
            sportType: 'Bóng đá: Ngoại Hạng Anh', 
            predictedWinner: 'Hòa 1-1', 
            winRate: 50, 
            detail: 'Trận cầu 6 điểm căng thẳng, khó có đội nào giành chiến thắng dễ dàng.' 
        }
    ];

    /**
     * Lưu mảng predictions hiện tại vào LocalStorage.
     */
    const savePredictions = () => {
        try {
            localStorage.setItem('predictions', JSON.stringify(predictions));
        } catch (e) {
            console.error('Lỗi khi lưu LocalStorage:', e);
        }
    };

    /**
     * Tạo và chèn phần tử HTML cho từng đối tượng dự đoán (Cập nhật DOM).
     * Bài tập 6: Đã sửa đổi để thêm index cho nút XÓA và gắn sự kiện xóa.
     */
    const renderPredictions = (data) => {
        productList.innerHTML = '';
        
        // Duyệt qua mảng và sử dụng index thực tế trong mảng 'predictions'
        data.forEach((item, index) => {
            const element = createNewPredictionElement(
                item.matchName, 
                item.sportType, 
                item.winRate, 
                item.detail, 
                item.predictedWinner,
                index // <-- Truyền index để sử dụng cho nút Xóa
            );
            // Dùng prepend để mục mới nhất (index 0) hiển thị đầu tiên
            productList.prepend(element); 
        });

        // Gắn sự kiện cho các nút Xóa sau khi DOM được tạo
        attachDeleteEvents();
    };
    
    /**
     * Tải dữ liệu từ LocalStorage và khởi tạo mảng predictions.
     */
    const loadPredictions = () => {
        try {
            const storedPredictions = localStorage.getItem('predictions');
            if (storedPredictions) {
                predictions = JSON.parse(storedPredictions);
                if (!Array.isArray(predictions)) {
                    throw new Error("Dữ liệu LocalStorage không phải là mảng.");
                }
            } else {
                // Sử dụng dữ liệu mẫu và lưu vào LocalStorage lần đầu
                predictions = SAMPLE_PREDICTIONS;
                savePredictions();
            }
        } catch (e) {
            console.error('Lỗi khi tải hoặc parse LocalStorage:', e);
            predictions = SAMPLE_PREDICTIONS;
        }
        
        // Luôn hiển thị dữ liệu (mẫu hoặc đã tải) lên giao diện
        renderPredictions(predictions);
    };

    // ===========================================
    // 3. HÀM TẠO PHẦN TỬ (Bài tập 4 & 6)
    // ===========================================
    
    /**
     * Hàm tạo phần tử <article> mới từ một đối tượng dữ liệu.
     */
    const createNewPredictionElement = (matchName, sportType, winRate, detail, predictedWinner, index) => {
        const newArticle = document.createElement('article');
        newArticle.className = 'product';
        newArticle.setAttribute('data-sport', sportType);
        
        const rateColor = winRate >= 70 ? 'green' : (winRate >= 50 ? 'orange' : 'red');
        const imagePlaceholder = `https://via.placeholder.com/300x150?text=${sportType.replace(/\s/g, '+')}`;

        newArticle.innerHTML = `
            <h3>${sportType}</h3>
            <p class="product-name"><strong>Trận đấu:</strong> ${matchName}</p>
            <p><strong>Dự đoán Người thắng:</strong> ${predictedWinner}</p> 
            <p><strong>Phân tích ngắn:</strong> ${detail}</p>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                <p><strong>Tỷ lệ chính xác:</strong> <span style="font-weight: bold; color: ${rateColor};">${winRate}%</span></p>
                <button class="delete-btn" data-index="${index}">Xóa</button> 
            </div>
            <img src="${imagePlaceholder}" alt="Ảnh minh họa ${sportType}">
        `;

        return newArticle;
    };


    // ===========================================
    // 4. CHỨC NĂNG TÌM KIẾM/LỌC DỰ ĐOÁN (Bài tập 3 & 5)
    // ===========================================

    const filterPredictions = (keyword) => {
        const lowerCaseKeyword = keyword.toLowerCase().trim();
        
        // Lọc trên mảng dữ liệu gốc (predictions)
        const filteredData = predictions.filter(item => {
            const name = item.matchName.toLowerCase();
            return name.includes(lowerCaseKeyword) || lowerCaseKeyword === '';
        });
        
        // Hiển thị kết quả đã lọc lên DOM
        renderPredictions(filteredData);
    };

    // Gắn sự kiện Tìm kiếm
    searchBtn.addEventListener('click', () => filterPredictions(searchInput.value));
    searchInput.addEventListener('keyup', () => filterPredictions(searchInput.value));


    // ===========================================
    // 5. CHỨC NĂNG ẨN/HIỆN FORM & HỦY (Bài tập 3 & 6 - Hiệu ứng)
    // ===========================================
    
    const toggleForm = () => {
        // Bài tập 6: Sử dụng classList.toggle với 'show-form' cho transition max-height
        addPredictionSection.classList.toggle('show-form');
        
        if (addPredictionSection.classList.contains('show-form')) {
            toggleAddFormBtn.textContent = 'Ẩn Form Thêm';
        } else {
            toggleAddFormBtn.textContent = 'Thêm Dự đoán';
            errorMessage.style.display = 'none';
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
    // 6. XỬ LÝ FORM THÊM DỰ ĐOÁN MỚI (Bài tập 4 & 5)
    // ===========================================

    const displayError = (message) => {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    };
    
    addPredictionForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        // Lấy giá trị
        const matchName = document.getElementById('new-match-name').value.trim();
        const sportType = document.getElementById('new-sport-type').value.trim();
        const predictedWinner = document.getElementById('new-predicted-winner').value.trim();
        const winRateInput = document.getElementById('new-win-rate').value.trim();
        const detail = document.getElementById('new-prediction-detail').value.trim();
        
        const winRate = Number(winRateInput);

        // Validation
        if (!matchName || !sportType || !predictedWinner) {
            return displayError("Vui lòng nhập đầy đủ các trường bắt buộc.");
        }
        
        if (isNaN(winRate) || winRate <= 0 || winRate > 100) {
            return displayError("Tỷ lệ thắng phải là số hợp lệ từ 1 đến 100.");
        }

        if (detail.length < 10) {
            return displayError("Chi tiết phân tích quá ngắn (tối thiểu 10 ký tự).");
        }

        // Dữ liệu hợp lệ: Tạo đối tượng DỮ LIỆU mới
        errorMessage.style.display = 'none'; 
        
        const newPrediction = {
            matchName, 
            sportType, 
            predictedWinner, 
            winRate, 
            detail
        };

        // 6.1. Cập nhật mảng dữ liệu (thêm vào đầu danh sách)
        predictions.unshift(newPrediction); 

        // 6.2. Lưu mảng cập nhật vào LocalStorage
        savePredictions(); 
        
        // 6.3. Cập nhật giao diện (Render lại toàn bộ danh sách)
        renderPredictions(predictions);
        
        // Hoàn tất
        alert(`Dự đoán mới ("${matchName}") đã được thêm thành công và được lưu!`);
        resetFormAndHide();
    });

    // ===========================================
    // 7. CHỨC NĂNG XÓA SẢN PHẨM (Bài tập 6)
    // ===========================================

    const deletePrediction = (index) => {
        // Xóa phần tử khỏi mảng predictions tại vị trí index
        predictions.splice(index, 1);
        
        // Lưu lại LocalStorage
        savePredictions();
        
        // Render lại giao diện
        renderPredictions(predictions);
        alert("Đã xóa dự đoán thành công!");
    };

    const attachDeleteEvents = () => {
        const deleteButtons = document.querySelectorAll('.delete-btn');
        deleteButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                // Lấy index từ thuộc tính data-index của nút
                const index = parseInt(event.target.dataset.index);
                if (confirm("Bạn có chắc chắn muốn xóa dự đoán này không? Hành động này không thể hoàn tác.")) {
                    deletePrediction(index);
                }
            });
        });
    };
    
    // ===========================================
    // 8. KHỞI CHẠY CHƯƠNG TRÌNH
    // ===========================================
    loadPredictions();
});