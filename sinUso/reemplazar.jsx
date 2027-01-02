const api = 1;

export const reemplazar = (tarea) =>
  api.put(`/tareas/${tarea.id}`, tarea).then((r) => r.data);
