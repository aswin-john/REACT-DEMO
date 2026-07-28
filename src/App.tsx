import Login from "./feature/auth/screens/Login";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

const App: React.FC = () => {
  // const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();
  //   console.log("Form Submitted");
  // };
  return (
    // <form
    //   onSubmit={handleSubmit}
    //   className="min-h-screen bg-[#F7F8FA] flex items-center justify-center"
    // >
    //   <div className="w-full max-w-96 px-4 flex flex-col  ">
    //     <p className="text-xl font-bold text-center">Sign in to your account</p>
    //     <p className="text-gray-500 text-center">
    //       Use your administrator credentials
    //     </p>

    //     <label className="text-sm text-gray-500 mt-6" htmlFor="email">
    //       Email address
    //     </label>
    //     <input
    //       id="email"
    //       name="email"
    //       type="email"
    //       autoComplete="email"
    //       placeholder="Email address"
    //       className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //     />

    //     <label className="text-sm text-gray-500 mt-4" htmlFor="password">
    //       Password
    //     </label>
    //     <input
    //       id="password"
    //       name="password"
    //       type="password"
    //       autoComplete="current-password"
    //       placeholder="Password"
    //       className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //     />
    //     <div className="mt-4 flex flex-row gap-2">
    //       <input
    //         type="checkbox"
    //         id="remember"
    //         name="remember"
    //         className="focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    //       />
    //       <label className="text-gray-500 " htmlFor="remember">
    //         Keep me signed in on this device
    //       </label>
    //     </div>

    //     <button
    //       type="submit"
    //       className="bg-blue-600 text-white py-2 px-4 rounded-md mt-4 hover:bg-blue-700 transition-colors duration-300"
    //     >
    //       Sign In
    //     </button>

    //     <p className="text-gray-400 text-center mt-5">
    //       Access is logged for security and compliance
    //     </p>
    //   </div>
    // </form>
    <BrowserRouter>
      {/* <Login /> */}
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
