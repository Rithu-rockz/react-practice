import conceptLogo from "../../assets/react.svg";

export const CORE_CONCEPTS = [
  {
    title: "Components",
    description:
      "The core ui building block - compose user interface by combining multiple components",
    img: conceptLogo,
  },
  {
    title: "JSX",
    description:
      "return potentially dynamic html code to define the actual markup that will be rendered",
    img: conceptLogo,
  },
  {
    title: "Props",
    description:
      "Make component dynamic by passing data from parent to child components",
    img: conceptLogo,
  },
  {
    title: "State",
    description:
      "Manage data that is local to a component and passing data from can change over time",
    img: conceptLogo,
  },
];

export const EXAMPLES = {
  components: {
    title: "components",
    description: "This is components example",
    code: `function Greeting() {
  return <h1>Hello, world!</h1>;
}`,
  },
  jsx: {
    title: "JSX",
    description: "This is JSX example",
    code: `const element = <h1>Hello, world!</h1>;`,
  },
  props: {
    title: "Props",
    description: "This is Props example",
    code: `function Welcome(props) {        
    return <h1>Hello, {props.name}</h1>;    

}`,
  },
  state: {
    title: "State",
    description: "This is State example",
    code: `function Counter() { 
    const [count, setCount] = useState(0);
    return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`,
  },
};
