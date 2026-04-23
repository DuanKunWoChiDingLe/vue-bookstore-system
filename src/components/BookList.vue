<script setup lang="ts">
import type { Book, SortBy, SortOrder } from '../store/booksSlice'

defineProps<{
  books: Book[]
  selectedBooks: string[]
  sortBy: SortBy
  sortOrder: SortOrder
  searchKeyword: string
}>()

const emit = defineEmits<{
  (e: 'book-click', book: Book): void
  (e: 'delete', book: Book): void
  (e: 'toggle-select', id: string): void
  (e: 'select-all'): void
  (e: 'sort-change', sortBy: SortBy): void
  (e: 'sort-order-change'): void
}>()

const isAllSelected = (books: Book[], selectedBooks: string[]) => {
  return books.length > 0 && selectedBooks.length === books.length
}
</script>

<template>
  <div class="book-list">
    <div class="list-header">
      <div class="select-all-wrapper">
        <el-checkbox
          :model-value="isAllSelected(books, selectedBooks)"
          @change="emit('select-all')"
          label="全选"
        />
      </div>
      <div class="sort-controls">
        <span class="sort-label">排序:</span>
        <el-select
          :model-value="sortBy"
          @change="emit('sort-change', $event)"
          style="width: 100px"
        >
          <el-option value="title" label="书名" />
          <el-option value="price" label="价格" />
          <el-option value="category" label="分类" />
        </el-select>
        <el-button
          class="sort-order-btn"
          @click="emit('sort-order-change')"
        >
          {{ sortOrder === 'asc' ? '↑ 升序' : '↓ 降序' }}
        </el-button>
      </div>
    </div>

    <div v-if="books.length === 0" class="empty-state">
      <div class="empty-icon">📚</div>
      <h3>{{ searchKeyword ? '未找到匹配的书籍' : '暂无书籍' }}</h3>
      <p>{{ searchKeyword ? '尝试使用其他关键词搜索' : '点击上方"添加书籍"按钮开始添加' }}</p>
    </div>

    <div v-else class="books-grid">
      <div
        v-for="book in books"
        :key="book.id"
        class="book-card"
        @click="emit('book-click', book)"
      >
        <div class="book-card-header">
          <el-checkbox
            :model-value="selectedBooks.includes(book.id)"
            @click.stop
            @change="emit('toggle-select', book.id)"
          />
          <el-tag type="info">{{ book.category }}</el-tag>
        </div>
        <div class="book-card-body">
          <h3 class="book-title">{{ book.title }}</h3>
          <p class="book-description">{{ book.description }}</p>
        </div>
        <div class="book-card-footer">
          <div class="book-price">
            <span class="price-symbol">¥</span>
            <span class="price-value">{{ book.price.toFixed(2) }}</span>
          </div>
          <el-button
            type="danger"
            size="small"
            @click.stop="emit('delete', book)"
          >
            删除
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.book-list {
  margin-top: 20px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f0f0f0;
  flex-wrap: wrap;
  gap: 20px;
}

.select-all-wrapper {
  display: flex;
  align-items: center;
}

.sort-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-label {
  font-size: 14px;
  color: #666;
  white-space: nowrap;
}

.sort-order-btn {
  color: #333;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  color: #666;
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 14px;
  color: #999;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
  width: 100%;
  box-sizing: border-box;
}

.book-card {
  background-color: white;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.book-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #4CAF50, #2196F3, #9C27B0);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.book-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.book-card:hover::before {
  transform: scaleX(1);
}

.book-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.book-card-body {
  margin-bottom: 16px;
}

.book-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.book-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.book-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.book-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-symbol {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.price-value {
  font-size: 20px;
  font-weight: 700;
  color: #333;
}

@media (max-width: 768px) {
  .list-header {
    flex-direction: column;
    align-items: stretch;
  }

  .sort-controls {
    justify-content: space-between;
  }

  .books-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1025px) {
  .books-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>