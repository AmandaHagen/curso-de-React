import { useState } from "react";
import Input from "./Input";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div
      className="bg-slate-400 text-left  text-slate-400 p-2 rounded-md flex flex-col justif gap-4"
      // className="w-screen h-screen bg-slate-500 flex justify-center p-6"
    >
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          if (title.trim() === "" || description.trim() === "") {
            alert("Por favor, preencha o título e a descrição da tarefa.");
            return; // Trim Impede a submissão se algum campo estiver vazio
          }
          onAddTaskSubmit(title, description); // função de callback para adicionar a tarefa
          setTitle(""); // Limpa o campo de título após a submissão
          setDescription(""); // Limpa o campo de descrição após a submissão
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-bold"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
