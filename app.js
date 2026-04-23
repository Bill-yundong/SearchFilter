class ThemeManager {
    constructor() {
        this.currentTheme = this.loadTheme();
        this.themes = ['dark', 'light', 'ocean', 'forest'];
        this.elements = {};
        this.init();
    }

    init() {
        this.cacheElements();
        this.applyTheme(this.currentTheme);
        this.bindEvents();
    }

    cacheElements() {
        this.elements = {
            themeSwitcher: document.getElementById('themeSwitcher'),
            themeToggleBtn: document.getElementById('themeToggleBtn'),
            themeMenu: document.getElementById('themeMenu'),
            themeOptions: document.querySelectorAll('.theme-option')
        };
    }

    bindEvents() {
        if (this.elements.themeToggleBtn) {
            this.elements.themeToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMenu();
            });
        }

        document.addEventListener('click', (e) => {
            if (this.elements.themeSwitcher && 
                !this.elements.themeSwitcher.contains(e.target)) {
                this.closeMenu();
            }
        });

        if (this.elements.themeOptions) {
            this.elements.themeOptions.forEach((option) => {
                option.addEventListener('click', (e) => {
                    const theme = option.dataset.theme;
                    if (theme) {
                        this.setTheme(theme);
                        this.closeMenu();
                    }
                });
            });
        }
    }

    toggleMenu() {
        if (this.elements.themeMenu) {
            this.elements.themeMenu.classList.toggle('active');
        }
    }

    openMenu() {
        if (this.elements.themeMenu) {
            this.elements.themeMenu.classList.add('active');
        }
    }

    closeMenu() {
        if (this.elements.themeMenu) {
            this.elements.themeMenu.classList.remove('active');
        }
    }

    setTheme(theme) {
        if (!this.themes.includes(theme)) {
            theme = 'dark';
        }
        
        this.currentTheme = theme;
        this.applyTheme(theme);
        this.saveTheme(theme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeOptions(theme);
    }

    updateThemeOptions(theme) {
        if (this.elements.themeOptions) {
            this.elements.themeOptions.forEach((option) => {
                const optionTheme = option.dataset.theme;
                if (optionTheme === theme) {
                    option.classList.add('active');
                } else {
                    option.classList.remove('active');
                }
            });
        }
    }

    loadTheme() {
        try {
            const saved = localStorage.getItem('theme');
            if (saved && this.themes.includes(saved)) {
                return saved;
            }
            
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
                return 'light';
            }
            
            return 'dark';
        } catch {
            return 'dark';
        }
    }

    saveTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch {
            console.warn('Failed to save theme');
        }
    }
}

class DataGenerator {
    constructor() {
        this.firstNames = [
            '张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴',
            '徐', '孙', '马', '朱', '胡', '林', '郭', '何', '高', '罗',
            '郑', '梁', '谢', '宋', '唐', '许', '邓', '冯', '韩', '曹'
        ];
        
        this.lastNames = [
            '伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '军', '洋',
            '勇', '艳', '杰', '娟', '涛', '明', '超', '秀兰', '霞', '平',
            '刚', '桂英', '文', '华', '玲', '辉', '鑫', '斌', '波', '宇'
        ];
        
        this.categories = [
            '技术文档', '用户指南', 'API 参考', '教程', '案例分析',
            '产品文档', '开发指南', '最佳实践', '常见问题', '版本说明'
        ];
        
        this.titles = [
            '快速入门指南', '高级配置选项', '性能优化技巧', '安全最佳实践',
            '错误处理与调试', '数据结构详解', '算法原理与实现', '网络编程基础',
            '并发编程指南', '内存管理详解', '数据库设计模式', '缓存策略优化',
            '微服务架构设计', '分布式系统原理', '前端工程化实践', '后端开发规范',
            '测试驱动开发', '持续集成部署', '容器化部署指南', '监控与告警系统'
        ];
        
        this.descriptions = [
            '本文档详细介绍了如何快速上手使用该产品，包括安装配置、基本操作和常见问题解答。适合初学者快速入门。',
            '深入探讨系统的高级配置选项，帮助用户根据实际需求进行个性化设置，提升系统性能和用户体验。',
            '分享一系列经过验证的性能优化技巧，涵盖代码优化、数据库优化、缓存策略等多个方面，助您打造高性能应用。',
            '全面介绍系统安全最佳实践，包括身份认证、权限控制、数据加密、安全审计等内容，保障系统安全运行。',
            '详细讲解如何进行有效的错误处理和调试，包括日志记录、错误追踪、性能分析等实用技巧，快速定位和解决问题。'
        ];
    }

    generate(count) {
        const data = [];
        for (let i = 0; i < count; i++) {
            data.push({
                id: i + 1,
                name: this.randomName(),
                title: this.randomTitle(),
                description: this.randomDescription(),
                category: this.randomCategory(),
                date: this.randomDate(),
                avatar: this.randomAvatar()
            });
        }
        return data;
    }

    randomName() {
        const firstName = this.firstNames[Math.floor(Math.random() * this.firstNames.length)];
        const lastName = this.lastNames[Math.floor(Math.random() * this.lastNames.length)];
        return firstName + lastName;
    }

    randomTitle() {
        return this.titles[Math.floor(Math.random() * this.titles.length)];
    }

    randomDescription() {
        return this.descriptions[Math.floor(Math.random() * this.descriptions.length)];
    }

    randomCategory() {
        return this.categories[Math.floor(Math.random() * this.categories.length)];
    }

    randomDate() {
        const now = new Date();
        const daysAgo = Math.floor(Math.random() * 365);
        const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
        return date.toLocaleDateString('zh-CN');
    }

    randomAvatar() {
        const colors = ['6366f1', 'a855f7', 'ec4899', 'f43f5e', 'f59e0b', '10b981', '06b6d4', '3b82f6'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

class Debouncer {
    constructor(delay = 150) {
        this.delay = delay;
        this.timeoutId = null;
    }

    debounce(fn) {
        return (...args) => {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
            }
            this.timeoutId = setTimeout(() => {
                fn(...args);
            }, this.delay);
        };
    }

    cancel() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }
}

class VirtualScroll {
    constructor(options) {
        this.container = options.container;
        this.spacer = options.spacer;
        this.content = options.content;
        this.itemHeight = options.itemHeight || 80;
        this.buffer = options.buffer || 5;
        this.items = [];
        this.selectedIndex = -1;
        this.renderItem = options.renderItem;
        this.onSelect = options.onSelect;
        
        this.init();
    }

    init() {
        this.container.addEventListener('scroll', () => {
            this.onScroll();
        });
    }

    setItems(items) {
        this.items = items;
        this.selectedIndex = -1;
        this.updateSpacer();
        
        const containerHeight = this.container.clientHeight;
        if (containerHeight <= 0) {
            requestAnimationFrame(() => {
                this.render();
            });
        } else {
            this.render();
        }
    }

    updateSpacer() {
        const totalHeight = this.items.length * this.itemHeight;
        this.spacer.style.height = `${totalHeight}px`;
    }

    onScroll() {
        requestAnimationFrame(() => {
            this.render();
        });
    }

    render() {
        const scrollTop = this.container.scrollTop;
        let containerHeight = this.container.clientHeight;
        
        if (containerHeight <= 0) {
            containerHeight = 400;
        }
        
        const startIndex = Math.max(0, Math.floor(scrollTop / this.itemHeight) - this.buffer);
        const endIndex = Math.min(
            this.items.length,
            Math.ceil((scrollTop + containerHeight) / this.itemHeight) + this.buffer
        );

        const visibleItems = this.items.slice(startIndex, endIndex);
        const offsetY = startIndex * this.itemHeight;

        this.content.style.transform = `translateY(${offsetY}px)`;
        
        let html = '';
        visibleItems.forEach((item, index) => {
            const actualIndex = startIndex + index;
            const isSelected = actualIndex === this.selectedIndex;
            html += this.renderItem(item, actualIndex, isSelected);
        });
        
        this.content.innerHTML = html;
    }

    setSelectedIndex(index) {
        if (index < 0 || index >= this.items.length) return;
        
        this.selectedIndex = index;
        
        const scrollTop = this.container.scrollTop;
        let containerHeight = this.container.clientHeight;
        
        if (containerHeight <= 0) {
            containerHeight = 400;
        }
        
        const itemTop = index * this.itemHeight;
        const itemBottom = itemTop + this.itemHeight;
        
        if (itemTop < scrollTop) {
            this.container.scrollTop = itemTop;
        } else if (itemBottom > scrollTop + containerHeight) {
            this.container.scrollTop = itemBottom - containerHeight;
        }
        
        this.render();
        
        if (this.onSelect && this.items[index]) {
            this.onSelect(this.items[index], index);
        }
    }

    selectNext() {
        let nextIndex;
        if (this.selectedIndex === -1) {
            nextIndex = 0;
        } else {
            nextIndex = Math.min(this.selectedIndex + 1, this.items.length - 1);
        }
        this.setSelectedIndex(nextIndex);
    }

    selectPrev() {
        let prevIndex;
        if (this.selectedIndex === -1) {
            prevIndex = Math.max(0, this.items.length - 1);
        } else {
            prevIndex = Math.max(this.selectedIndex - 1, 0);
        }
        this.setSelectedIndex(prevIndex);
    }

    getSelectedItem() {
        if (this.selectedIndex >= 0 && this.selectedIndex < this.items.length) {
            return this.items[this.selectedIndex];
        }
        return null;
    }
}

class Highlighter {
    static highlight(text, keyword) {
        if (!keyword || !text) return text;
        
        const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedKeyword})`, 'gi');
        
        return text.replace(regex, '<span class="result-highlight">$1</span>');
    }
}

class SearchEngine {
    constructor() {
        this.worker = null;
        this.callbacks = new Map();
        this.callbackId = 0;
    }

    async init() {
        return new Promise((resolve, reject) => {
            try {
                const workerCode = `
                    let data = [];

                    function buildIndex(items) {
                        data = items;
                    }

                    function search(keyword) {
                        if (!keyword || keyword.trim() === '') {
                            return [];
                        }
                        
                        const lowerKeyword = keyword.toLowerCase().trim();
                        const results = [];
                        
                        for (let i = 0; i < data.length; i++) {
                            const item = data[i];
                            let score = 0;
                            
                            if (item.title.toLowerCase().includes(lowerKeyword)) {
                                score += 100;
                            }
                            if (item.name.toLowerCase().includes(lowerKeyword)) {
                                score += 80;
                            }
                            if (item.description.toLowerCase().includes(lowerKeyword)) {
                                score += 50;
                            }
                            if (item.category.toLowerCase().includes(lowerKeyword)) {
                                score += 30;
                            }
                            
                            if (score > 0) {
                                results.push({ ...item, score });
                            }
                        }
                        
                        return results.sort((a, b) => b.score - a.score);
                    }

                    self.onmessage = function(e) {
                        const { type, payload, id } = e.data;
                        
                        switch (type) {
                            case 'INIT':
                                buildIndex(payload.data);
                                self.postMessage({ type: 'INIT_COMPLETE', id });
                                break;
                            case 'SEARCH':
                                const startTime = performance.now();
                                const results = search(payload.keyword);
                                const searchTime = performance.now() - startTime;
                                self.postMessage({ 
                                    type: 'SEARCH_RESULT', 
                                    payload: { results, searchTime },
                                    id 
                                });
                                break;
                        }
                    };
                `;

                const blob = new Blob([workerCode], { type: 'application/javascript' });
                const workerUrl = URL.createObjectURL(blob);
                this.worker = new Worker(workerUrl);
                
                this.worker.onmessage = (e) => {
                    const { type, payload, id } = e.data;
                    const callback = this.callbacks.get(id);
                    if (callback) {
                        callback.resolve({ type, payload });
                        this.callbacks.delete(id);
                    }
                };

                this.worker.onerror = (error) => {
                    console.error('Worker error:', error);
                };

                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async initData(data) {
        return this.sendMessage('INIT', { data });
    }

    async search(keyword) {
        return this.sendMessage('SEARCH', { keyword });
    }

    sendMessage(type, payload) {
        return new Promise((resolve, reject) => {
            const id = ++this.callbackId;
            this.callbacks.set(id, { resolve, reject });
            this.worker.postMessage({ type, payload, id });
        });
    }

    terminate() {
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
        }
    }
}

class SearchApp {
    constructor() {
        this.dataGenerator = new DataGenerator();
        this.debouncer = new Debouncer(150);
        this.searchEngine = new SearchEngine();
        this.virtualScroll = null;
        this.searchHistory = this.loadHistory();
        this.suggestions = [
            '快速入门', '性能优化', '安全配置', 'API 文档', '最佳实践',
            '错误处理', '数据库', '缓存策略', '微服务', '前端开发'
        ];
        
        this.DATA_COUNT = 50000;
        this.elements = {};
        this.currentSearchId = 0;
        
        this.init();
    }

    async init() {
        this.cacheElements();
        await this.initSearchEngine();
        this.initVirtualScroll();
        this.bindEvents();
        this.updateStats();
        this.renderSuggestions();
        this.renderHistory();
    }

    cacheElements() {
        this.elements = {
            searchTrigger: document.getElementById('searchTrigger'),
            searchOverlay: document.getElementById('searchOverlay'),
            searchBackdrop: document.getElementById('searchBackdrop'),
            searchInput: document.getElementById('searchInput'),
            searchClose: document.getElementById('searchClose'),
            searchClear: document.getElementById('searchClear'),
            searchLoading: document.getElementById('searchLoading'),
            searchResults: document.getElementById('searchResults'),
            searchEmpty: document.getElementById('searchEmpty'),
            searchInitial: document.getElementById('searchInitial'),
            resultCount: document.getElementById('resultCount'),
            renderInfo: document.getElementById('renderInfo'),
            searchTime: document.getElementById('searchTime'),
            matchCount: document.getElementById('matchCount'),
            totalCount: document.getElementById('totalCount'),
            virtualScrollContainer: document.getElementById('virtualScrollContainer'),
            virtualScrollSpacer: document.getElementById('virtualScrollSpacer'),
            virtualScrollContent: document.getElementById('virtualScrollContent'),
            suggestionTags: document.getElementById('suggestionTags'),
            historyList: document.getElementById('historyList'),
            searchHistory: document.getElementById('searchHistory')
        };
    }

    async initSearchEngine() {
        await this.searchEngine.init();
        const data = this.dataGenerator.generate(this.DATA_COUNT);
        await this.searchEngine.initData(data);
    }

    initVirtualScroll() {
        this.virtualScroll = new VirtualScroll({
            container: this.elements.virtualScrollContainer,
            spacer: this.elements.virtualScrollSpacer,
            content: this.elements.virtualScrollContent,
            itemHeight: 80,
            buffer: 5,
            renderItem: (item, index, isSelected) => this.renderResultItem(item, index, isSelected),
            onSelect: (item, index) => this.onItemSelect(item, index)
        });
    }

    renderResultItem(item, index, isSelected) {
        const keyword = this.elements.searchInput.value;
        const highlightedTitle = Highlighter.highlight(item.title, keyword);
        const highlightedName = Highlighter.highlight(item.name, keyword);
        const highlightedDesc = Highlighter.highlight(item.description, keyword);
        
        const selectedClass = isSelected ? 'selected' : '';
        
        return `
            <div class="search-result-item ${selectedClass}" data-index="${index}">
                <div class="result-avatar" style="background: #${item.avatar}">
                    ${item.name.charAt(0)}
                </div>
                <div class="result-content">
                    <div class="result-title">${highlightedTitle}</div>
                    <div class="result-description">${highlightedDesc}</div>
                    <div class="result-meta">
                        <span class="result-category">${item.category}</span>
                        <span class="result-date">${item.date}</span>
                    </div>
                </div>
            </div>
        `;
    }

    bindEvents() {
        this.elements.searchTrigger.addEventListener('click', () => this.openSearch());
        
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.openSearch();
            }
        });

        this.elements.searchClose.addEventListener('click', () => this.closeSearch());
        this.elements.searchBackdrop.addEventListener('click', () => this.closeSearch());

        document.addEventListener('keydown', (e) => {
            if (!this.isOpen()) return;
            
            if (e.key === 'Escape') {
                this.closeSearch();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.virtualScroll.selectNext();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.virtualScroll.selectPrev();
            } else if (e.key === 'Enter') {
                const selectedItem = this.virtualScroll.getSelectedItem();
                if (selectedItem) {
                    this.selectItem(selectedItem);
                }
            }
        });

        const debouncedSearch = this.debouncer.debounce((value) => {
            this.performSearch(value);
        });

        this.elements.searchInput.addEventListener('input', (e) => {
            const value = e.target.value.trim();
            this.toggleClearButton(value);
            
            if (value === '') {
                this.showInitialState();
                this.elements.searchLoading.style.display = 'none';
            } else {
                this.elements.searchLoading.style.display = 'flex';
                debouncedSearch(value);
            }
        });

        this.elements.searchClear.addEventListener('click', () => {
            this.elements.searchInput.value = '';
            this.elements.searchInput.focus();
            this.toggleClearButton('');
            this.showInitialState();
        });

        let clickTimeout = null;
        
        this.elements.virtualScrollContent.addEventListener('click', (e) => {
            const itemEl = e.target.closest('.search-result-item');
            if (itemEl) {
                const index = parseInt(itemEl.dataset.index, 10);
                
                if (clickTimeout) {
                    clearTimeout(clickTimeout);
                    clickTimeout = null;
                    const item = this.virtualScroll.items[index];
                    if (item) {
                        this.selectItem(item);
                    }
                    return;
                }
                
                this.virtualScroll.setSelectedIndex(index);
                
                clickTimeout = setTimeout(() => {
                    clickTimeout = null;
                }, 300);
            }
        });
    }

    async performSearch(keyword) {
        const searchId = ++this.currentSearchId;
        const startTime = performance.now();
        const result = await this.searchEngine.search(keyword);
        const totalTime = performance.now() - startTime;
        
        if (searchId !== this.currentSearchId) {
            return;
        }
        
        this.elements.searchLoading.style.display = 'none';
        
        const { results, searchTime } = result.payload;
        
        this.elements.searchTime.textContent = `${Math.round(totalTime)}ms`;
        this.elements.matchCount.textContent = results.length;
        
        if (results.length === 0) {
            this.showEmptyState();
        } else {
            this.showResultsState();
            
            requestAnimationFrame(() => {
                if (searchId !== this.currentSearchId) {
                    return;
                }
                
                this.virtualScroll.setItems(results);
                
                if (results.length > 0) {
                    requestAnimationFrame(() => {
                        if (searchId === this.currentSearchId) {
                            this.virtualScroll.setSelectedIndex(0);
                        }
                    });
                }
                
                this.elements.resultCount.textContent = `${results.length} 个结果`;
                this.elements.renderInfo.textContent = `渲染: ${Math.min(results.length, 20)} 项 (虚拟滚动)`;
            });
        }
        
        this.addToHistory(keyword);
    }

    showInitialState() {
        this.elements.searchResults.classList.remove('active');
        this.elements.searchEmpty.classList.remove('active');
        this.elements.searchInitial.classList.add('active');
        this.elements.resultCount.textContent = '0 个结果';
        this.elements.renderInfo.textContent = '';
    }

    showResultsState() {
        this.elements.searchResults.classList.add('active');
        this.elements.searchEmpty.classList.remove('active');
        this.elements.searchInitial.classList.remove('active');
    }

    showEmptyState() {
        this.elements.searchResults.classList.remove('active');
        this.elements.searchEmpty.classList.add('active');
        this.elements.searchInitial.classList.remove('active');
        this.elements.resultCount.textContent = '0 个结果';
        this.elements.renderInfo.textContent = '';
    }

    toggleClearButton(value) {
        this.elements.searchClear.style.display = value ? 'flex' : 'none';
    }

    openSearch() {
        this.elements.searchOverlay.classList.add('active');
        setTimeout(() => {
            this.elements.searchInput.focus();
        }, 50);
    }

    closeSearch() {
        this.elements.searchOverlay.classList.remove('active');
        this.elements.searchInput.value = '';
        this.toggleClearButton('');
        this.showInitialState();
    }

    isOpen() {
        return this.elements.searchOverlay.classList.contains('active');
    }

    onItemSelect(item, index) {
    }

    selectItem(item) {
        alert(`选择了: ${item.title}\n作者: ${item.name}\n分类: ${item.category}`);
        this.closeSearch();
    }

    updateStats() {
        this.elements.totalCount.textContent = this.DATA_COUNT.toLocaleString();
    }

    renderSuggestions() {
        let html = '';
        this.suggestions.forEach((suggestion) => {
            html += `
                <span class="suggestion-tag" data-keyword="${suggestion}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="M21 21l-4.35-4.35"></path>
                    </svg>
                    ${suggestion}
                </span>
            `;
        });
        this.elements.suggestionTags.innerHTML = html;
        
        this.elements.suggestionTags.addEventListener('click', (e) => {
            const tag = e.target.closest('.suggestion-tag');
            if (tag) {
                const keyword = tag.dataset.keyword;
                this.elements.searchInput.value = keyword;
                this.toggleClearButton(keyword);
                this.elements.searchInput.focus();
                this.performSearch(keyword);
            }
        });
    }

    renderHistory() {
        if (this.searchHistory.length === 0) {
            this.elements.searchHistory.style.display = 'none';
            return;
        }
        
        this.elements.searchHistory.style.display = 'block';
        
        let html = '';
        this.searchHistory.slice(0, 5).forEach((keyword) => {
            html += `
                <div class="history-item" data-keyword="${keyword}">
                    <svg class="history-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12,6 12,12 16,14"></polyline>
                    </svg>
                    <span>${keyword}</span>
                </div>
            `;
        });
        this.elements.historyList.innerHTML = html;
        
        this.elements.historyList.addEventListener('click', (e) => {
            const item = e.target.closest('.history-item');
            if (item) {
                const keyword = item.dataset.keyword;
                this.elements.searchInput.value = keyword;
                this.toggleClearButton(keyword);
                this.elements.searchInput.focus();
                this.performSearch(keyword);
            }
        });
    }

    addToHistory(keyword) {
        if (!keyword || keyword.trim() === '') return;
        
        const trimmedKeyword = keyword.trim();
        const index = this.searchHistory.indexOf(trimmedKeyword);
        if (index > -1) {
            this.searchHistory.splice(index, 1);
        }
        
        this.searchHistory.unshift(trimmedKeyword);
        this.searchHistory = this.searchHistory.slice(0, 10);
        
        this.saveHistory();
        this.renderHistory();
    }

    loadHistory() {
        try {
            const saved = localStorage.getItem('searchHistory');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    saveHistory() {
        try {
            localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
        } catch {
            console.warn('Failed to save search history');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new SearchApp();
});
