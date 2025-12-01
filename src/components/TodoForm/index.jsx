import { Button } from "../Button";
import { TextInput } from "../TextInput";
import "./TodoFormStyle.css";

export function TodoForm({ onSubmit }) {

  return (
    <form className="todo-form" action={onSubmit}>
      <TextInput 
      placeholder="Digite o item que deseja adicionar" 
      required
      name="description"
      />

      <Button>Salvar item</Button>
    </form>
  )
}