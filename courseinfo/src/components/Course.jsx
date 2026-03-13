const Course = ({course}) => {
    return(
      <>
        <Header course={course.name}/>
        <Content parts={course.parts}/>
      </>
    )
  }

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
        <Total total={parts.reduce((acc, curr) => acc + curr.exercises, 0)}/>
      </>
    )
  }
  
  const Total = ({total}) => {
    return(
      <p>
        <strong>total of exercises {total}</strong>
      </p>
    )
  }
  
export default Course