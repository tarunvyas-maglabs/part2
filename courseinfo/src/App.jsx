const Header = (props) => {
  return(
    <h1>{props.course}</h1>
  )
}

const Part = ({name, exercises}) => {
  return(
    <p>
      {name} {exercises}
    </p>
  )
}

const Content = ({parts}) => {
  return(
    <>
      {parts.map(part => <Part key={part.id} name={part.name} exercises={part.exercises}/>)}
      <Total parts={parts}/>
    </>
  )
}

const Total = (props) => {
  return(
    <p>
      <strong>total of exercises {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</strong>
    </p>
  )
}

const Course = ({course}) => {
  return(
    <>
      <Header course={course.name}/>
      <Content parts={course.parts}/>
    </>
  )
}

const App = () => {
  const course = {
    id: 1,
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      }
    ]
  }

  return <Course course={course} />
}

export default App