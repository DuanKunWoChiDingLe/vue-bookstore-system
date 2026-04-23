import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Book {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
}

export type SortBy = 'title' | 'price' | 'category';
export type SortOrder = 'asc' | 'desc';

interface BooksState {
  books: Book[];
  selectedBooks: string[];
  sortBy: SortBy;
  sortOrder: SortOrder;
  searchKeyword: string;
}

const initialState: BooksState = {
  books: [
    {
      id: '1',
      title: 'TypeScript入门',
      price: 49.9,
      category: '编程',
      description: 'TypeScript基础教程，适合初学者快速入门'
    },
    {
      id: '2',
      title: 'React实战',
      price: 89.9,
      category: '编程',
      description: 'React框架实战指南，深入理解组件化开发'
    },
    {
      id: '3',
      title: '三体',
      price: 39.9,
      category: '科幻',
      description: '刘慈欣科幻小说，探索宇宙文明的宏大叙事'
    },
    {
      id: '4',
      title: 'JavaScript高级程序设计',
      price: 99.9,
      category: '编程',
      description: '前端开发必读经典，深入理解JavaScript语言'
    },
    {
      id: '5',
      title: '活着',
      price: 29.9,
      category: '文学',
      description: '余华代表作，讲述生命的坚韧与力量'
    },
    {
      id: '6',
      title: '百年孤独',
      price: 45.0,
      category: '文学',
      description: '马尔克斯魔幻现实主义巨著'
    }
  ],
  selectedBooks: [],
  sortBy: 'title',
  sortOrder: 'asc',
  searchKeyword: ''
};

export const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action: PayloadAction<Omit<Book, 'id'>>) => {
      const newBook: Book = {
        ...action.payload,
        id: Date.now().toString()
      };
      state.books.push(newBook);
    },
    updateBook: (state, action: PayloadAction<Book>) => {
      const index = state.books.findIndex(book => book.id === action.payload.id);
      if (index !== -1) {
        state.books[index] = action.payload;
      }
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter(book => book.id !== action.payload);
      state.selectedBooks = state.selectedBooks.filter(id => id !== action.payload);
    },
    deleteSelectedBooks: (state) => {
      state.books = state.books.filter(book => !state.selectedBooks.includes(book.id));
      state.selectedBooks = [];
    },
    toggleSelectBook: (state, action: PayloadAction<string>) => {
      const index = state.selectedBooks.indexOf(action.payload);
      if (index === -1) {
        state.selectedBooks.push(action.payload);
      } else {
        state.selectedBooks = state.selectedBooks.filter(id => id !== action.payload);
      }
    },
    clearSelectedBooks: (state) => {
      state.selectedBooks = [];
    },
    setSelectedBooks: (state, action: PayloadAction<string[]>) => {
      state.selectedBooks = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },
    setSearchKeyword: (state, action: PayloadAction<string>) => {
      state.searchKeyword = action.payload;
    }
  }
});

export const {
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
} = booksSlice.actions;

export default booksSlice.reducer;