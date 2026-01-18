import { defineStore } from "pinia";
import { reactive, ref, computed } from "vue";
import { useModalStore } from "./modal";

export const useTasksStore = defineStore("tasks", () => {
  const tasks = reactive(JSON.parse(localStorage.getItem("tasks")) || []);

  let filterBy = ref("");

  const setFilter = (val) => {
    filterBy.value = val;
  };

  const filteredTasks = computed(() => {
    return tasks.filter((task) => {
      switch (filterBy.value) {
        case "todo":
          return !task.completed;
        case "done":
          return task.completed;
        default:
          return task;
      }
    });
  });

  const toggleCompleted = (id) => {
    if (
      tasks.filter((task) => {
        if (task.id === id) {
          task.completed = !task.completed;
        }
      })
    );
  };

  const addTask = (newTask) => {
    const modalStore = useModalStore();

    if (!newTask.name || !newTask.description)
      return alert("Task name and description is required");
    newTask.id = Math.max(...tasks.map((task) => task.id)) + 1;
    tasks.push(newTask);
    modalStore.setModalState(false);
  };

  return {
    tasks,
    filterBy,
    setFilter,
    filteredTasks,
    toggleCompleted,
    addTask,
  };
});
