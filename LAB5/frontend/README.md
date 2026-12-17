1. install package in frontend
  - by `npm create vite@latest`
  - setup by selecting 
  . , React , Javascript , ESLint , then Yes

2. It create the a frontend project

3. Test by changing title from `index.html` 

4. Then clear the `App.jsx` then type the content - 
    - `function App(){ return <h1>Welcome to React</h1> ;}`
    - `export default App ; `


1. js function that must return html contents 

# APP.jsx
- must start with capital letter 
- extension must be .jsx
- must return some html/other component content 
- it may be exported 
- we can import only if that particular component is exported 


# Use() 
it is function of react package that will manage page static update on page on (html) of any thing like button click , validation error 

it return two things 
- a variable
- a function 

`const [isLogin, setLogin] = useState (false);`

`const [count , setcount] = useState(0)`

`const [products , setProducts] = useState([]) ; `

`const [error , setError] = useState() ;`

`const [loading , setLoading] = useState() `

# UseEffect()
- it is a function in react pacjage that will automatically execute some codes after page load it also contains a dependency array that will tell how many times use effect will execute if it is blank then it execute only onse 