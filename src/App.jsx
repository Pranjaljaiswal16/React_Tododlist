import Create from "./component/Create";
import Read from "./component/Read";

const App = () => {
  return (
    <div className="w-screen h-screen bg-gray-900 flex p-10 text-white">
      <Create />
      <Read />
    </div>
  );
};

export default App;
