<script setup>
import { storeToRefs } from "pinia";
import { useTasksStore } from "../store/tasks";

const store = useTasksStore();

const { filterBy } = storeToRefs(store);

const { setFilter } = store;
</script>

<template>
  <div class="filters">
    <div>
      <p>Filter by state</p>
      <div class="badges">
        <div
          class="badge"
          :class="{ selected: filterBy === 'todo' }"
          @click="setFilter('todo')"
        >
          To-Do
        </div>
        <div
          class="badge"
          :class="{ selected: filterBy === 'done' }"
          @click="setFilter('done')"
        >
          Done
        </div>
        <span class="clear" v-show="filterBy" @click="setFilter('')">
          x clear
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.filters {
  display: flex;
  flex-direction: column;
  margin: 40px 0;

  p {
    font-size: 16px;
    font-weight: 400;
    line-height: 21px;
    letter-spacing: 0em;
    text-align: left;
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 14px 0;
    align-items: center;
  }

  .clear {
    font-size: 14px;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: 0em;
    text-align: left;
    cursor: pointer;
  }

  .badge {
    padding: 8px 7px;
    background-color: var(--gray-color);
    color: var(--black-color);
    font-size: 14px;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: 0em;
    text-align: left;
    border-radius: 8px;
    cursor: pointer;
    user-select: none;

    &.selected {
      background-color: #e42c5f;
      color: var(--white-color);
    }
  }
}
</style>
