<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { store } from './store'
import {
  addBook,
  updateBook,
  deleteBook,
  deleteSelectedBooks,
  toggleSelectBook,
  clearSelectedBooks,
  setSelectedBooks,
  setSortBy,
  setSortOrder,
  setSearchKeyword
} from './store/booksSlice'
import type { Book, SortBy, SortOrder } from './store/booksSlice'
import BookList from './components/BookList.vue'
import BookForm from './components/BookForm.vue'

// 屏幕尺寸变化监听
const isScreenChanged = ref(false)
const initialScreenWidth = ref(window.innerWidth)

const handleResize = () => {
  const currentWidth = window.innerWidth
  const screenWidth = window.screen.availWidth
  
  // 检查是否最大化
  if (currentWidth === screenWidth) {
    isScreenChanged.value = false
  } else if (currentWidth !== initialScreenWidth.value) {
    isScreenChanged.value = true
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const books = ref(store.getState().books.books)
const selectedBooks = ref<string[]>(store.getState().books.selectedBooks)
const sortBy = ref<SortBy>(store.getState().books.sortBy)
const sortOrder = ref<SortOrder>(store.getState().books.sortOrder)
const searchKeyword = ref(store.getState().books.searchKeyword)

const isAddDialogOpen = ref(false)
const isEditDialogOpen = ref(false)
const currentBook = ref<Book | undefined>()

store.subscribe(() => {
  const state = store.getState()
  books.value = state.books.books
  selectedBooks.value = state.books.selectedBooks
  sortBy.value = state.books.sortBy
  sortOrder.value = state.books.sortOrder
  searchKeyword.value = state.books.searchKeyword
})

const filteredBooks = computed(() => {
  if (!searchKeyword.value.trim()) return books.value
  const keyword = searchKeyword.value.toLowerCase()
  return books.value.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.category.toLowerCase().includes(keyword) ||
    book.description.toLowerCase().includes(keyword)
  )
})

const sortedBooks = computed(() => {
  return [...filteredBooks.value].sort((a, b) => {
    let comparison = 0
    if (sortBy.value === 'title') {
      comparison = a.title.localeCompare(b.title)
    } else if (sortBy.value === 'price') {
      comparison = a.price - b.price
    } else if (sortBy.value === 'category') {
      comparison = a.category.localeCompare(b.category)
    }
    return sortOrder.value === 'asc' ? comparison : -comparison
  })
})

const handleAddBook = (book: Omit<Book, 'id'>) => {
  store.dispatch(addBook(book))
  isAddDialogOpen.value = false
}

const handleUpdateBook = (book: Book | Omit<Book, 'id'>) => {
  if ('id' in book) {
    store.dispatch(updateBook(book))
    isEditDialogOpen.value = false
    currentBook.value = undefined
  }
}

const handleDeleteBook = (id: string) => {
  if (confirm('确定要删除这本书吗？此操作不可撤销。')) {
    store.dispatch(deleteBook(id))
  }
}

const handleDeleteSelectedBooks = () => {
  if (selectedBooks.value.length > 0) {
    if (confirm(`确定要删除选中的 ${selectedBooks.value.length} 本书籍吗？此操作不可撤销。`)) {
      store.dispatch(deleteSelectedBooks())
    }
  }
}

const handleToggleSelectBook = (id: string) => {
  store.dispatch(toggleSelectBook(id))
}

const handleSelectAll = () => {
  if (selectedBooks.value.length === filteredBooks.value.length) {
    store.dispatch(clearSelectedBooks())
  } else {
    const allBookIds = filteredBooks.value.map(book => book.id)
    store.dispatch(setSelectedBooks(allBookIds))
  }
}

const handleSortChange = (newSortBy: SortBy) => {
  store.dispatch(setSortBy(newSortBy))
}

const handleSortOrderChange = () => {
  store.dispatch(setSortOrder(sortOrder.value === 'asc' ? 'desc' : 'asc'))
}

const handleSearchChange = (keyword: string) => {
  store.dispatch(setSearchKeyword(keyword))
}

const handleBookClick = (book: Book) => {
  currentBook.value = book
  isEditDialogOpen.value = true
}

const handleCardDelete = (book: Book) => {
  if (confirm(`确定要删除书籍"${book.title}"吗？此操作不可撤销。`)) {
    store.dispatch(deleteBook(book.id))
  }
}

const handleEditDialogDelete = () => {
  if (currentBook.value && confirm(`确定要删除书籍"${currentBook.value.title}"吗？此操作不可撤销。`)) {
    store.dispatch(deleteBook(currentBook.value.id))
    isEditDialogOpen.value = false
    currentBook.value = undefined
  }
}
</script>

<template>
  <div class="app" :style="isScreenChanged ? { maxWidth: '1200px', width: '100%' } : { width: '1200px' }">
    <header class="header">
      <div class="header-content">
        <div class="logo-section">
          <span class="logo-icon">📚</span>
          <h1>线上图书系统</h1>
        </div>
        <div class="header-actions">
          <el-button
            v-if="selectedBooks.length > 0"
            type="danger"
            @click="handleDeleteSelectedBooks"
          >
            🗑️ 批量删除 ({{ selectedBooks.length }})
          </el-button>
          <el-button type="primary" @click="isAddDialogOpen = true" :style="{ background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)', border: 'none', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }">
            ➕ 添加书籍
          </el-button>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="toolbar">
        <div class="search-box">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索书名、分类或描述..."
            clearable
            @input="handleSearchChange(searchKeyword)"
          >
            <template #prefix>
              <span>🔍</span>
            </template>
          </el-input>
        </div>
        <div class="stats">
          <span class="stat-item">
            <span class="stat-label">共</span>
            <span class="stat-value">{{ books.length }}</span>
            <span class="stat-label">本书籍</span>
          </span>
          <span v-if="searchKeyword" class="stat-item highlight">
            <span class="stat-label">搜索结果</span>
            <span class="stat-value">{{ filteredBooks.length }}</span>
            <span class="stat-label">本</span>
          </span>
        </div>
      </div>

      <BookList
        :books="sortedBooks"
        :selected-books="selectedBooks"
        :sort-by="sortBy"
        :sort-order="sortOrder"
        :search-keyword="searchKeyword"
        @book-click="handleBookClick"
        @delete="handleCardDelete"
        @toggle-select="handleToggleSelectBook"
        @select-all="handleSelectAll"
        @sort-change="handleSortChange"
        @sort-order-change="handleSortOrderChange"
      />
    </main>

    <el-dialog v-model="isAddDialogOpen" title="新增书籍" width="500px">
      <BookForm
        :is-edit="false"
        @submit="handleAddBook"
        @cancel="isAddDialogOpen = false"
      />
    </el-dialog>

    <el-dialog v-model="isEditDialogOpen" title="编辑书籍" width="500px">
      <BookForm
        v-if="currentBook"
        :book="currentBook"
        :is-edit="true"
        @submit="handleUpdateBook"
        @cancel="isEditDialogOpen = false; currentBook = undefined"
      />
      <template #footer>
        <el-button
          type="danger"
          @click="handleEditDialogDelete"
        >
          🗑️ 删除此书籍
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
  background-image: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}

.header {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 30px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  width: 100%;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 32px;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

.logo-section h1 {
  font-size: 28px;
  color: #333;
  font-weight: 700;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.main {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 30px;
  width: 100%;
  box-sizing: border-box;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.search-box {
  flex: 1;
  min-width: 280px;
  max-width: 400px;
}

.stats {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #666;
}

.stat-value {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.stat-item.highlight {
  background-color: #f0f9eb;
  padding: 4px 12px;
  border-radius: 12px;
  color: #67c23a;
}

.stat-item.highlight .stat-value {
  color: #67c23a;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .logo-section {
    justify-content: center;
  }

  .header-actions {
    justify-content: center;
  }

  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box {
    max-width: none;
  }

  .stats {
    justify-content: center;
  }
}
</style>