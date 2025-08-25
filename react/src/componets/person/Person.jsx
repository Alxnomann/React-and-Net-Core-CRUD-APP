import { useEffect, useState } from "react"
import PersonForm from "./PersonForm"
import PersonList from "./PersonList"
import { useForm } from "react-hook-form"
import toast, { Toaster } from 'react-hot-toast'
import axios from "axios"

function Person() {
  const BASE_URL=import.meta.env.VITE_BASE_API_URL
  const [people, setPeople] = useState( [
    // { id: 1, firstName: "Test1", lastName: "Test1" },
    // { id: 2, firstName: "Test2", lastName: "Test2" },
    // { id: 3, firstName: "Test3", lastName: "Test3" },
    ])
   
  const [edit, setEdit] = useState(null);
  useEffect(() => {
    try {
      const LoadPeople = async()=>{
            const peopleData =((await axios.get(BASE_URL+'/People'))).data;
            setPeople(peopleData)
      }
        LoadPeople();
    } catch (error) {
      console.log(error);
      toast.error("Erro had occured!")
    }
  
  }, [])
  

  const defaultFormValues = {
    id: 0,
    firstName: '',
    lastName: ''
  }

  const methods = useForm({
    defaultValues: defaultFormValues
  });

  useEffect(() => {
    if (edit) {
      methods.reset(edit);
    }
  }, [edit, methods])

  const handlePersonEdit = (person ) => {
    setEdit(person )
  }

  const handlePersonDelete = async(person ) => {
     try {
      // https://localhost:7040/api/People?id=7
      // await axios.delete(`${BASE_URL}/People/${person.id}`);
      await axios.delete(`${BASE_URL}/People?id=${person.id}`);

      setPeople((prevdata)=>prevdata.filter(
        p=>p.id != person.id));
    console.log(person);
    toast.success("Deleted Sucessfull")
     } catch (error) {
      toast.error("Erro on deleting!",error)
     }
  }

  const handleFormReset = () => {
    methods.reset(defaultFormValues)
    setEdit(null);
  }
   const handleFormSubmit =async (person) => {
  try {
      if(person.id<=0){
     const createdPerson = (await axios.post(BASE_URL+'/People',person)).data;
          setPeople((prevdata)=>[...prevdata,createdPerson])
    }else{
        // await axios.put(`${BASE_URL}+${'/People'}+/${person.id}`,person)-->  Wrong
        await axios.put(`${BASE_URL}/People/${person.id}`, person);

      setPeople((prevdata)=>prevdata.map(
        p=>p.id === person.id ?person  :   p // if in people array all loop cheack 
        // all data id and edit button click data same to true:add new person 
        // false: If IDs don't match: keep the original person unchanged
      ));
    }
    methods.reset(defaultFormValues);
    toast.success("Saved Sucessfull!");
  } catch (error) {
  toast.error("Erro had occured!",error)
    
  }
  }
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Person Management
          </h1>
        </div>

        <PersonForm 
          methods={methods} 
          onFormReset={handleFormReset} 
          onFormSubmit={handleFormSubmit}
        />
        <PersonList  
          people={people} 
          onPersonEdit={handlePersonEdit} 
          onPersonDelete={handlePersonDelete}
        />
      </div>
    </div>
  )
}

export default Person
