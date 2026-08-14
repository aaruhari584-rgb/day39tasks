import { createContext, useContext, useState } from "react";
import "./App.css";

/* =========================
   CONTEXTS
========================= */

const UserContext = createContext();
const ThemeContext = createContext();
const StudentContext = createContext();
const EmployeeContext = createContext();
const CartContext = createContext();
const DashboardContext = createContext();

/* =========================
   CHILD COMPONENTS
========================= */

function UserChild() {
  const user = useContext(UserContext);

  return (
    <div className="child-box">
      <h3>Child Component</h3>
      <p>
        Username: <strong>{user.username}</strong>
      </p>
    </div>
  );
}

function ThemeChild() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="child-box">
      <h3>Theme Child</h3>

      <p>
        Current Mode: <strong>{theme}</strong>
      </p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

function StudentChild() {
  const student = useContext(StudentContext);

  return (
    <div className="child-box">
      <h3>Student Details</h3>

      <p>Name: {student.name}</p>

      <p>Course: {student.course}</p>

      <p>Age: {student.age}</p>
    </div>
  );
}

function EmployeeChild() {
  const employee = useContext(EmployeeContext);

  return (
    <div className="child-box">
      <h3>Employee Details</h3>

      <p>Name: {employee.name}</p>

      <p>Role: {employee.role}</p>

      <p>Department: {employee.department}</p>
    </div>
  );
}

function ProductChild() {
  const { cart, addToCart } = useContext(CartContext);

  return (
    <div className="child-box">
      <h3>Products Page</h3>

      <p>Products in Cart: {cart.length}</p>

      <button
        onClick={() =>
          addToCart({
            id: 1,
            name: "Laptop",
            price: 50000,
          })
        }
      >
        Add Laptop
      </button>

      <button
        onClick={() =>
          addToCart({
            id: 2,
            name: "Mobile",
            price: 20000,
          })
        }
      >
        Add Mobile
      </button>
    </div>
  );
}

function CartChild() {
  const { cart } = useContext(CartContext);

  return (
    <div className="child-box">
      <h3>Cart Page</h3>

      {cart.length === 0 ? (
        <p>No products in cart</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>
            {item.name} - ₹{item.price}
          </p>
        ))
      )}
    </div>
  );
}

function ChildOne() {
  const user = useContext(UserContext);

  return (
    <div className="child-box">
      <h3>Child Component 1</h3>
      <p>Hello {user.username}</p>
    </div>
  );
}

function ChildTwo() {
  const user = useContext(UserContext);

  return (
    <div className="child-box">
      <h3>Child Component 2</h3>
      <p>Role: {user.role}</p>
    </div>
  );
}

function ChildThree() {
  const user = useContext(UserContext);

  return (
    <div className="child-box">
      <h3>Child Component 3</h3>
      <p>Email: {user.email}</p>
    </div>
  );
}

/* Dashboard Child */

function DashboardChild() {
  const dashboard = useContext(DashboardContext);

  return (
    <div className="dashboard-grid">

      <div className="dashboard-card">
        <h3>👤 User</h3>
        <p>{dashboard.username}</p>
      </div>

      <div className="dashboard-card">
        <h3>💼 Role</h3>
        <p>{dashboard.role}</p>
      </div>

      <div className="dashboard-card">
        <h3>📧 Email</h3>
        <p>{dashboard.email}</p>
      </div>

      <div className="dashboard-card">
        <h3>📊 Department</h3>
        <p>{dashboard.department}</p>
      </div>

    </div>
  );
}

/* =========================
   MAIN APP
========================= */

function App() {

  const [task, setTask] = useState(1);

  const [theme, setTheme] = useState("light");

  const [cart, setCart] = useState([]);

  const user = {
    username: "Rahul",
    role: "Software Developer",
    email: "rahul@gmail.com",
  };

  const student = {
    name: "Arun",
    course: "React JS",
    age: 21,
  };

  const employee = {
    name: "Priya",
    role: "Frontend Developer",
    department: "IT",
  };

  const dashboard = {
    username: "Rahul",
    role: "Admin",
    email: "rahul@gmail.com",
    department: "IT",
  };

  const toggleTheme = () => {
    setTheme(
      theme === "light"
        ? "dark"
        : "light"
    );
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <UserContext.Provider value={user}>

      <ThemeContext.Provider
        value={{
          theme,
          toggleTheme,
        }}
      >

        <StudentContext.Provider value={student}>

          <EmployeeContext.Provider value={employee}>

            <CartContext.Provider
              value={{
                cart,
                addToCart,
              }}
            >

              <DashboardContext.Provider
                value={dashboard}
              >

                <div
                  className={`app ${
                    theme === "dark"
                      ? "dark"
                      : ""
                  }`}
                >

                  <h1>
                    Context API - Tasks 1 to 10
                  </h1>

                  {/* TASK BUTTONS */}

                  <div className="task-buttons">

                    {Array.from(
                      { length: 10 },
                      (_, index) => (
                        <button
                          key={index + 1}
                          className={
                            task === index + 1
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            setTask(index + 1)
                          }
                        >
                          Task {index + 1}
                        </button>
                      )
                    )}

                  </div>

                  {/* TASK 1 */}

                  {task === 1 && (
                    <div className="task-card">

                      <h2>
                        Task 1: Create Simple Context
                      </h2>

                      <p>
                        Context is created using
                        <strong> createContext()</strong>.
                      </p>

                      <div className="child-box">
                        <h3>User Context</h3>

                        <p>
                          Username: {user.username}
                        </p>

                        <p>
                          Role: {user.role}
                        </p>
                      </div>

                    </div>
                  )}

                  {/* TASK 2 */}

                  {task === 2 && (
                    <div className="task-card">

                      <h2>
                        Task 2: Pass Username Globally
                      </h2>

                      <p>
                        Username is passed through
                        Context Provider.
                      </p>

                      <div className="child-box">
                        <h3>Global Username</h3>

                        <p>
                          {user.username}
                        </p>
                      </div>

                    </div>
                  )}

                  {/* TASK 3 */}

                  {task === 3 && (
                    <div className="task-card">

                      <h2>
                        Task 3: Display Username
                        in Child Component
                      </h2>

                      <UserChild />

                    </div>
                  )}

                  {/* TASK 4 */}

                  {task === 4 && (
                    <div className="task-card">

                      <h2>
                        Task 4: Create Theme Context
                      </h2>

                      <ThemeChild />

                    </div>
                  )}

                  {/* TASK 5 */}

                  {task === 5 && (
                    <div className="task-card">

                      <h2>
                        Task 5: Dark / Light Mode
                      </h2>

                      <div
                        className={`theme-box ${
                          theme === "dark"
                            ? "dark-theme"
                            : "light-theme"
                        }`}
                      >

                        <h3>
                          {theme === "dark"
                            ? "🌙 Dark Mode"
                            : "☀️ Light Mode"}
                        </h3>

                        <p>
                          Current theme is{" "}
                          <strong>
                            {theme}
                          </strong>
                        </p>

                        <button
                          onClick={toggleTheme}
                        >
                          Change Theme
                        </button>

                      </div>

                    </div>
                  )}

                  {/* TASK 6 */}

                  {task === 6 && (
                    <div className="task-card">

                      <h2>
                        Task 6: Create Student
                        Context
                      </h2>

                      <StudentChild />

                    </div>
                  )}

                  {/* TASK 7 */}

                  {task === 7 && (
                    <div className="task-card">

                      <h2>
                        Task 7: Create Employee
                        Context
                      </h2>

                      <EmployeeChild />

                    </div>
                  )}

                  {/* TASK 8 */}

                  {task === 8 && (
                    <div className="task-card">

                      <h2>
                        Task 8: Create Cart Context
                      </h2>

                      <div className="two-column">

                        <ProductChild />

                        <CartChild />

                      </div>

                    </div>
                  )}

                  {/* TASK 9 */}

                  {task === 9 && (
                    <div className="task-card">

                      <h2>
                        Task 9: Multiple Child
                        Components
                      </h2>

                      <div className="three-column">

                        <ChildOne />

                        <ChildTwo />

                        <ChildThree />

                      </div>

                    </div>
                  )}

                  {/* TASK 10 */}

                  {task === 10 && (
                    <div className="task-card">

                      <h2>
                        Task 10: Global Dashboard
                        Context
                      </h2>

                      <p className="description">
                        Dashboard data is shared
                        globally using Context API.
                      </p>

                      <DashboardChild />

                    </div>
                  )}

                </div>

              </DashboardContext.Provider>

            </CartContext.Provider>

          </EmployeeContext.Provider>

        </StudentContext.Provider>

      </ThemeContext.Provider>

    </UserContext.Provider>
  );
}

export default App;