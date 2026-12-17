import MyButton from "./MyButton";

const User = () => {

  const Data = {
    name: "Abu Bakar",
    age: "21",
    isAdmin: false,
    theme: "dark",
  };

  return (
    <>
      <h2>Name:{Data.name}</h2>
      <h2>Age:{Data.age}</h2>
    </>
  );
};
const Book = (props ) => {
  return (
    <>
      <h1>Book Name: {props.name}</h1>
      <h2>Book Price: {props.price}</h2>
      <h1>Book Author: {props.author}</h1>
    </>
  );
};
function App() {
  return (
    <>
    <MyButton />
    </>
  );
}
export default App;
