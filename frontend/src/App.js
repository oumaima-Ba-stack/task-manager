import "./styles/App.css";

import { useState } from "react";

import axios from "axios";

import {
  FaTrash,
  FaEdit,
  FaTasks,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

function App() {

  // ======================
  // AUTH
  // ======================

  const [isLogin, setIsLogin] =
    useState(true);

  const [user, setUser] =
    useState(null);

  // REGISTER
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  // LOGIN
  const [loginEmail,
    setLoginEmail] =
    useState("");

  const [loginPassword,
    setLoginPassword] =
    useState("");



  // ======================
  // TASKS
  // ======================

  const [tasks, setTasks] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [status, setStatus] =
    useState("Pending");

  const [editingId,
    setEditingId] =
    useState(null);



  // ======================
  // FETCH TASKS
  // ======================

  const fetchTasks = async () => {

  if(!user) return;

  const res = await axios.get(
    `http://localhost:5000/tasks/${user.id}`
  );

  setTasks(res.data);

};



  // ======================
  // ADD TASK
  // ======================

 const addTask = async () => {

  if (!title) return;

  await axios.post(
    "http://localhost:5000/tasks",
    {
      title,
      status,
      user_id: user.id,
    }
  );

  setTitle("");

  setStatus("Pending");

  fetchTasks();

};



  // ======================
  // DELETE TASK
  // ======================

  const deleteTask = async (id) => {

    await axios.delete(
      `http://localhost:5000/tasks/${id}`
    );

    fetchTasks();

  };



  // ======================
  // START EDIT
  // ======================

  const startEdit = (task) => {

    setTitle(task.title);

    setStatus(task.status);

    setEditingId(task.id);

  };



  // ======================
  // UPDATE TASK
  // ======================

  const updateTask = async (id) => {

    await axios.put(
      `http://localhost:5000/tasks/${id}`,
      {
        title,
        status,
      }
    );

    setEditingId(null);

    setTitle("");

    setStatus("Pending");

    fetchTasks();

  };



  // ======================
  // REGISTER
  // ======================

  const register = async () => {

    const res = await axios.post(
      "http://localhost:5000/register",
      {
        name,
        email,
        password,
      }
    );

    alert(res.data);

    setIsLogin(true);

  };



  // ======================
  // LOGIN
  // ======================

  const login = async () => {

  const res = await axios.post(
    "http://localhost:5000/login",
    {
      email: loginEmail,
      password: loginPassword,
    }
  );

  if (res.data.user) {

    setUser(res.data.user);

    const tasksRes = await axios.get(
      `http://localhost:5000/tasks/${res.data.user.id}`
    );

    setTasks(tasksRes.data);

  } else {

    alert("Wrong Email or Password");

  }

};



  // ======================
  // LOGOUT
  // ======================

 const logout = () => {

  setUser(null);

  setTasks([]);

};



  // ======================
  // DASHBOARD
  // ======================

  if (user) {

    const completed =
      tasks.filter(
        (t) =>
          t.status?.toLowerCase() ===
          "completed"
      ).length;

    const pending =
      tasks.filter(
        (t) =>
          t.status?.toLowerCase() ===
          "pending"
      ).length;

    const progress =
      tasks.filter(
        (t) =>
          t.status?.toLowerCase() ===
          "in progress"
      ).length;

    return (

      <div className="dashboard">

        {/* SIDEBAR */}

        <div className="sidebar">

          <div>

            <h1 className="logo">
              Task Manager
            </h1>

            <ul>

              <li className="active">
                Dashboard
              </li>

              

            </ul>

          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>



        {/* MAIN */}

        <div className="main-content">

          {/* HEADER */}

          <div className="header">

            <div>

              <h1>Dashboard</h1>

              <p>
                Welcome back,
                {" "}
                {user.name}
              </p>

            </div>

          </div>



          {/* STATS */}

          <div className="stats">

            <div className="stat-card blue">

              <FaTasks />

              <h1>
                {tasks.length}
              </h1>

              <p>Total Tasks</p>

            </div>



            <div className="stat-card orange">

              <FaClock />

              <h1>
                {pending}
              </h1>

              <p>Pending</p>

            </div>



            <div className="stat-card red">

              <FaClock />

              <h1>
                {progress}
              </h1>

              <p>In Progress</p>

            </div>



            <div className="stat-card green">

              <FaCheckCircle />

              <h1>
                {completed}
              </h1>

              <p>Completed</p>

            </div>

          </div>



          {/* TASK FORM */}

          <div className="task-form">

            <input
              type="text"
              placeholder="Enter task..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />



            <select
              value={status}
              onChange={(e)=>
                setStatus(e.target.value)
              }
            >

              <option value="Pending">
                Pending
              </option>

              <option value="In Progress">
                In Progress
              </option>

              <option value="Completed">
                Completed
              </option>

            </select>



            {editingId ? (

              <button
                onClick={() =>
                  updateTask(editingId)
                }
              >
                Update
              </button>

            ) : (

              <button
                onClick={addTask}
              >
                Add Task
              </button>

            )}

          </div>



          {/* TASKS */}

          <div className="tasks-section">

            <div className="tasks-header">

              <h2>Tasks</h2>

            </div>



            <div className="task-table">

              {tasks.map((task) => (

                <div
                  className="task-row"
                  key={task.id}
                >

                  <div>

                    <h3>
                      {task.title}
                    </h3>



                    <span
                      className={
                        task.status?.toLowerCase()
                        === "pending"

                        ? "pending"

                        : task.status?.toLowerCase()
                        === "completed"

                        ? "completed"

                        : "progress"
                      }
                    >

                      {task.status}

                    </span>

                  </div>



                  <div className="actions">

                    <FaEdit
                      className="edit"
                      onClick={() =>
                        startEdit(task)
                      }
                    />

                    <FaTrash
                      className="delete"
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    />

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    );

  }



  // ======================
  // AUTH
  // ======================

  return (

    <div className="auth-container">

      <div className="auth-box">

        <h1>
          Task Manager
        </h1>

        <h2>
          {isLogin
            ? "Login"
            : "Register"}
        </h2>



        {!isLogin && (

          <input
            type="text"
            placeholder="Name"
            onChange={(e) =>
              setName(e.target.value)
            }
          />

        )}



        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>

            isLogin
              ? setLoginEmail(
                  e.target.value
                )
              : setEmail(
                  e.target.value
                )

          }
        />



        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>

            isLogin
              ? setLoginPassword(
                  e.target.value
                )
              : setPassword(
                  e.target.value
                )

          }
        />



        {isLogin ? (

          <button onClick={login}>
            Login
          </button>

        ) : (

          <button onClick={register}>
            Register
          </button>

        )}



        <p className="switch-text">

          {isLogin
            ? "Don't have account?"
            : "Already have account?"}

          <span
            onClick={() =>
              setIsLogin(!isLogin)
            }
          >

            {isLogin
              ? " Register"
              : " Login"}

          </span>

        </p>

      </div>

    </div>

  );

}

export default App;