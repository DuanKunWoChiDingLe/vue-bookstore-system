<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Book } from '../store/booksSlice'

const props = defineProps<{
  book?: Book
  isEdit: boolean
}>()

const emit = defineEmits<{
  (e: 'submit', book: Omit<Book, 'id'> | Book): void
  (e: 'cancel'): void
}>()

const title = ref(props.book?.title || '')
const price = ref<number | ''>(props.book?.price || 0)
const category = ref(props.book?.category || '')
const description = ref(props.book?.description || '')

watch(() => props.book, (newBook) => {
  if (newBook) {
    title.value = newBook.title
    price.value = newBook.price
    category.value = newBook.category
    description.value = newBook.description
  }
})

const handleSubmit = () => {
  const finalPrice = price.value === '' ? 0 : price.value
  if (props.isEdit && props.book) {
    emit('submit', {
      id: props.book.id,
      title: title.value,
      price: finalPrice,
      category: category.value,
      description: description.value
    })
  } else {
    emit('submit', {
      title: title.value,
      price: finalPrice,
      category: category.value,
      description: description.value
    })
  }
}
</script>

<template>
  <el-form @submit.prevent="handleSubmit" class="book-form">
    <el-form-item label="书名">
      <el-input v-model="title" placeholder="请输入书名" required />
    </el-form-item>
    <el-form-item label="价格">
      <el-input-number
        v-model="price"
        :min="0"
        :precision="2"
        placeholder="请输入价格"
        style="width: 100%"
      />
    </el-form-item>
    <el-form-item label="分类">
      <el-input v-model="category" placeholder="请输入分类" required />
    </el-form-item>
    <el-form-item label="描述">
      <el-input
        v-model="description"
        type="textarea"
        :rows="3"
        placeholder="请输入描述"
        required
      />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" native-type="submit">
        {{ isEdit ? '保存' : '添加' }}
      </el-button>
      <el-button @click="emit('cancel')">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped>
.book-form {
  padding: 10px 0;
}
</style>