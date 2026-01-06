import { createContext, useState } from 'react';

// 1. Création du contexte
export const TaskContext = createContext();

// 2. Création du Provider (le gardien de tes données)
export const TaskProvider = ({ children }) => {
  const [verified, setVerified] = useState(false);
  const [taskList, setTaskList] = useState([]);

  // Fonction pour ajouter une tâche
  const addNewTask = (title) => {
    const newTask = { id: taskList.length + 1, title: title };
    setTaskList([...taskList, newTask]);
  };

  // Fonction pour supprimer une tâche
  const deleteTask = (id) => {
    setTaskList(taskList.filter((task) => task.id !== id));
  };

  // fonction pour éditer une tâche
  const editTask = (id, newTitle, description) => {
    setTaskList(
      taskList.map((task) =>
        task.id === id ? { ...task, title: newTitle, description: description } : task
      )
    );
    return id;
  };
  // verifier une tâche
  const verifyTask = (id) =>{
    
    
  }

  return (
    <TaskContext.Provider value={{ taskList, addNewTask, deleteTask, editTask }}>
      {children}
    </TaskContext.Provider>
  );
};