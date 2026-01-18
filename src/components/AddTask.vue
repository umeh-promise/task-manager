<script setup>
import { useTasksStore } from "../store/tasks";

const store = useTasksStore();
const { addTask } = store;

let newTask = { completed: false };
</script>

<template>
  <form class="form" @submit.prevent="addTask(newTask)">
    <div class="add-task">
      <h3>Add a new task</h3>
      <fieldset>
        <label for="title">Title</label>
        <input
          v-model="newTask.name"
          type="text"
          name="title"
          placeholder="Enter a title..."
        />
      </fieldset>
      <fieldset>
        <label for="title">Description</label>
        <textarea
          v-model="newTask.description"
          name="description"
          rows="4"
          placeholder="Enter a description..."
        ></textarea>
      </fieldset>
      <button class="btn gray">Add Task</button>
    </div>
  </form>
</template>

<style scoped lang="scss">
.form {
  display: flex;
  flex-direction: column;
  max-width: 100%;

  .add-task {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  label {
    font-size: 12px;
    font-weight: 500;
    line-height: 16px;
    letter-spacing: 0em;
    text-align: left;
  }

  input,
  select,
  textarea {
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: 0em;
    text-align: left;
    border: 1px solid #c2c2c2;
    border-radius: 4px;
    padding: 8px 12px;
    margin-top: 5px;
    width: 100%;

    &::placeholder {
      color: #a6a6a6;
    }
  }

  .btn {
    width: fit-content;
    padding-inline: 23px;
  }
}
</style>
