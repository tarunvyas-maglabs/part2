import phonebookService from "../services/phonebook"
import { useState, useEffect } from 'react'

const Filter = ({onChange}) => {
  return(
    <div>
    filter shown with: <input type="search" onChange={onChange} />
    </div>
  )
}

const Notification = ({message}) => {
  if(!message){
    return null
  }

  let className = "message";
  if (message.toLowerCase().includes("added")){
    className = "message success"
  } else if (message.toLowerCase().includes("removed")){
    className = "message alert";
  }

  return(
    <div className={className}>
      <p>
        {message}
      </p>
    </div>
  )
}

const PersonForm = ({onSubmit, nameChange, newName, numberChange, newNumber}) =>{
  return(
    <form onSubmit={onSubmit}>
        <div>
          name: <input value={newName} onChange={nameChange}/>
        </div>
        <div>number: <input value={newNumber} onChange={numberChange}/></div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
  )
}

const Persons =({personsToShow, deletePerson}) => {
  return(
    <div>
      {personsToShow.map(person =>
      <p 
        key={[person.id]}>{person.name} {person.number}
        <button onClick={() => deletePerson(person.id)}>delete</button>
      </p>
      )}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchValue, setSearchValue] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    phonebookService
    .getAll()
    .then(response => {
      setPersons(response.data)
    })
  }, [])

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value)
  }

  const personsToShow = (searchValue.length > 0) ?
  persons.filter(person => person.name.includes(searchValue)) : persons

  const deletePerson = (id) => {
    const person = persons.find(p => p.id === id);
    if(window.confirm(`Delete ${person.name} ?`)){
      phonebookService
      .deletePerson(id)
      .then(response => {
        setPersons(persons.filter(person => person.id !== id))
      })
    }
  }

  const addRecord = (event) => {
    event.preventDefault();

    const personInPhonebook = persons.find(person => person.name.toLowerCase() === newName.toLowerCase());
    
    if(personInPhonebook){
      if(window.confirm(`${personInPhonebook.name} is already added to phonebook, replace the old number with a new one?`)){
        const updatedPerson = {...personInPhonebook, number: newNumber}
        phonebookService
        .update(personInPhonebook.id, updatedPerson)
        .then(response => {
          console.log(response);
          setPersons(persons.map(person => person.id === updatedPerson.id ? response.data : person))
        })
        .catch(error => {
          setMessage(`Information of ${updatedPerson.name} has already been removed from the server`);
          setTimeout(() => {
            setMessage("")
          }, 5000)
        })
        setPersons(persons.filter(person => person.id !== updatedPerson.id))
      }
    } else {
      const newPhoneRecord = {name: newName, number: newNumber, id: persons.length + 1};
      phonebookService
      .create(newPhoneRecord)
      .then(response =>{
        setPersons(persons.concat(response.data))
        setMessage(`Added ${newPhoneRecord.name}`)
        setTimeout(() => {
          setMessage("")
        }, 5000)
      })
    }
    setNewName('');
    setNewNumber('');
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message}/>
      <Filter onChange={handleSearchChange}/>
      <h3>add a new</h3>
      <PersonForm 
        onSubmit={addRecord} 
        newName={newName}
        newNumber={newNumber}
        nameChange={handleNameChange} 
        numberChange={handleNumberChange}
      />
      <h3>Numbers</h3>
      <Persons personsToShow={personsToShow} deletePerson={deletePerson}/>
    </div>
  )
}

export default App