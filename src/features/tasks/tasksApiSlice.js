import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const tasksApiSlice = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com" }),
  tagTypes: ["Task"],
  endpoints: (builder) => ({
   
    getTasks: builder.query({
      query: () => "/todos?_limit=10",
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: "Task", id })), { type: "Task", id: "LIST" }]
          : [{ type: "Task", id: "LIST" }],
    }),

    getTaskById: builder.query({
      query: (id) => `/todos/${id}`,
      providesTags: (result, error, id) => [{ type: "Task", id }],
    }),

   
    addTask: builder.mutation({
      query: (newTask) => ({
        url: "/todos",
        method: "POST",
        body: newTask,
      }),
      async onQueryStarted(newTask, { dispatch, queryFulfilled }) {
        const optimisticTask = {
          id: Date.now(),
          title: newTask.title,
          completed: false,
          userId: 1,
        };
        const patch = dispatch(
          tasksApiSlice.util.updateQueryData("getTasks", undefined, (draft) => {
            draft.unshift(optimisticTask);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),

    updateTask: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/todos/${id}`,
        method: "PATCH",
        body: patch,
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const patchList = dispatch(
          tasksApiSlice.util.updateQueryData("getTasks", undefined, (draft) => {
            const task = draft.find((t) => t.id === id);
            if (task) Object.assign(task, patch);
          })
        );
        const patchDetail = dispatch(
          tasksApiSlice.util.updateQueryData("getTaskById", String(id), (draft) => {
            Object.assign(draft, patch);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchList.undo();
          patchDetail.undo();
        }
      },
    }),

    deleteTask: builder.mutation({
      query: (id) => ({
        url: `/todos/${id}`,
        method: "DELETE",
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          tasksApiSlice.util.updateQueryData("getTasks", undefined, (draft) => {
            const index = draft.findIndex((t) => t.id === id);
            if (index !== -1) draft.splice(index, 1);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskByIdQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApiSlice;
