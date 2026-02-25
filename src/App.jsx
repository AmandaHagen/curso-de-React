import "./App.css";
import { useEffect, useState } from "react";
import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTask";
import Title from "./components/Title";
import { v4 as uuidv4 } from "uuid";

function App() {
  const id = uuidv4();
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const fetchTasks = async () => {
      //PEGAR OS DADOS QUE VIERAM DA API
      const pegarOsDados = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        },
      );
      //PEGAR OS DADOS QUE ELA RETORNA
      const pegarOsDadosJson = await pegarOsDados.json();

      //CHAMAR/PERSISTIR ESSES DADOS NO STATE
      setTasks(pegarOsDadosJson);
    };
    fetchTasks();
  }, []);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }
  /*fim da função onTaskClick*/

  /*Deletar tarefas*/
  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }
  /*fim da função onDeleteTaskClick*/

  /*Adicionar nova tarefa*/
  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: uuidv4(), // Gerar um ID único para a nova tarefa
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  } //fim da função onAddTaskSubmit

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
