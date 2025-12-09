import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
    filter: 'all',
    searchQuery: ''
  }),
  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    },
    filteredTodos: (state) => {
      if (state.filter === 'pending') {
        return state.todos.filter(todo => !todo.isCompleted)
      } else if (state.filter === 'completed') {
        return state.todos.filter(todo => todo.isCompleted)
      }
      return state.todos
    },
    searchedTodos: (state) => {
      let results = state.todos
      
      if (state.filter === 'pending') {
        results = results.filter(todo => !todo.isCompleted)
      } else if (state.filter === 'completed') {
        results = results.filter(todo => todo.isCompleted)
      }
      
      if (state.searchQuery.trim()) {
        results = results.filter(todo => 
          todo.text.toLowerCase().includes(state.searchQuery.toLowerCase())
        )
      }
      
      return results
    }
  },
  actions: {
    storeTodo(payload) {
      this.todos.push({ id: this.nextId++, text: payload.text, isCompleted: false })
    },
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { ...this.todos[index], text: payload.text, isCompleted: payload.isCompleted }
      }
    },
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)
      if (index > -1 && index < this.todos.length) {
        this.todos.splice(index, 1)
      }
    },
    setFilter(filterType) {
      this.filter = filterType
    },
    setSearchQuery(query) {
      this.searchQuery = query
    }
  }
})