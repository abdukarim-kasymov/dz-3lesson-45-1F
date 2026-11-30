import { useState } from "react";
import { useUsersStore } from "./useUsersStore";

const initialState = {
    username: "",
    age: "",
};

export default function App() {
    const [form, setForm] = useState(initialState);
    const users = useUsersStore((store) => store.users);
    const addUser = useUsersStore((store) => store.addUser);

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addUser(form);
        setForm(initialState);
    };

    console.log(users);

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Введите имя"
                    onChange={onChange}
                    value={form.username}
                />
                <input
                    type="text"
                    name="age"
                    placeholder="Введите возраст"
                    onChange={onChange}
                    value={form.age}
                />
                <button type="submit">создать пользователя</button>
            </form>

            {users.map((item) => {
                return (
                    <div key={item.id}>
                        <h3>
                            <strong>имя: </strong> {item.username}
                        </h3>
                        <span>
                            <strong>возраст: </strong>
                            {item.age} лет
                        </span>
                    </div>
                );
            })}
        </div>
    );
}
