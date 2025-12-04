import { Button } from "../Button";
import { TextInput } from "../TextInput";
import "./TodoFormStyle.css";

export function TodoForm({ onSubmit, defaultValue }) {

  return (
    <form className="todo-form" action={onSubmit}>
      <TextInput 
      placeholder="Digite o item que deseja adicionar" 
      required
      name="description"
      defaultValue={defaultValue}
      />

      <Button>Salvar item</Button>
    </form>
  )
}