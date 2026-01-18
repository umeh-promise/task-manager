import { defineStore } from "pinia";
import { reactive, ref, computed } from "vue";
import { useModalStore } from "./modal";

export const useTasksStore = defineStore("tasks", () => {
  const tasks = reactive([
    {
      name: "Website design",
      description:
        "Define the style guide, branding and create the webdesign on Figma.",
      completed: true,
      id: 1,
    },
    {
      name: "Website development",
      description: "Develop the portfolio website using Vue JS.",
      completed: false,
      id: 2,
    },
    {
      name: "Hosting and infrastructure",
      description:
        "Define hosting, domain and infrastructure for the portfolio website.",
      completed: false,
      id: 3,
    },
    {
      name: "Composition API",
      description:
        "Learn how to use the composition API and how it compares to the options API.",
      completed: true,
      id: 4,
    },
    {
      name: "Pinia",
      description: "Learn how to setup a store using Pinia.",
      completed: true,
      id: 5,
    },
    {
      name: "Groceries",
      description: "Buy rice, apples and potatos.",
      completed: false,
      id: 6,
    },
    {
      name: "Bank account",
      description: "Open a bank account for my freelance business.",
      completed: false,
      id: 7,
    },
  ]);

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
