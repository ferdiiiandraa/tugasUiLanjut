<template>
  <h3>To-Do ⏳</h3>
  <form @submit.prevent="storeTodo(todo)">
    <input v-model="todo.text" type="text" name="text" />
    <button :disabled="!todo.text" type="submit" style="margin: 0 8px;">Add</button>
  </form>
  
  <!-- Search Input -->
  <div style="margin: 16px 0;">
    <input 
      v-model="searchQuery" 
      type="text" 
      placeholder="🔍 Cari todo..." 
      style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;"
    />
  </div>
  
  <!-- Filter Buttons -->
  <div style="margin: 16px 0; display: flex; gap: 8px;">
    <button 
      @click="setFilter('all')" 
      :style="{ fontWeight: filter === 'all' ? 'bold' : 'normal', backgroundColor: filter === 'all' ? '#ddd' : '#fff' }"
    >
      Semua ({{ todos.length }})
    </button>
    <button 
      @click="setFilter('pending')" 
      :style="{ fontWeight: filter === 'pending' ? 'bold' : 'normal', backgroundColor: filter === 'pending' ? '#ddd' : '#fff' }"
    >
      Pending ({{ pendingTodos.length }})
    </button>
    <button 
      @click="setFilter('completed')" 
      :style="{ fontWeight: filter === 'completed' ? 'bold' : 'normal', backgroundColor: filter === 'completed' ? '#ddd' : '#fff' }"
    >
      Selesai ({{ completedTodos.length }})
    </button>
  </div>
  
  <div>
    <ul>
      <li v-for="todo in searchedTodos" :key="todo.id" style="margin: 8px 0">
        <span style="margin: 0 8px;">{{ todo.text }}</span>
        <button @click="updateTodo({ ...todo, isCompleted: true})" style="margin: 0 4px;">✅</button>
        <button @click="destroyTodo(todo.id)">❌</button>
      </li>
    </ul>
    <p v-if="searchedTodos.length === 0" style="color: #999; font-style: italic;">Tidak ada todo</p>
  </div>
</template>

    <script>
    import { mapActions, mapState } from 'pinia';
    import { useTodos } from '@/stores/todos';

    export default {
      data: () => ({
        todo: {
          id: null,
          text: null,
          isCompleted: false
        },
        searchQuery: ''
      }),
      computed: {
        ...mapState(useTodos, [
          'pendingTodos', 
          'completedTodos',
          'filteredTodos',
          'searchedTodos',
          'todos',
          'filter'
        ])
      },
      watch: {
        searchQuery(newVal) {
          this.setSearchQuery(newVal)
        }
      },
      methods: {
        ...mapActions(useTodos, [
          'storeTodo', 
          'updateTodo',
          'destroyTodo',
          'setFilter',
          'setSearchQuery'
        ])
      }
    }
    </script>