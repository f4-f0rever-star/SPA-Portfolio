import {useState} from "react"

const PortfolioForm = (props) => {
    //state to store the title, description, and category input value
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")

    //submit to run and prevent from refreshing after submit
    const handleSubmit = (event) => {
        event.preventDefault()

        //Create a new form to the parent component
        const project = {
            id: Date.now(),
            title,
            description,
            category,
        } 

        //pass the new for to the parent component
        props.addProject(project)

        //clear after submission
        setTitle("")
        setDescription("")
        setCategory("")
    }

    return (
        //add form listeners
        <form onSubmit={handleSubmit}>
            <input type = "text" placeholder = "Title" value = {title} onChange = {(event) => setTitle(event.target.value)}/>
            <input type = "text" placeholder = "Description" value = {description} onChange = {(event) => setDescription(event.target.value)}/>
            <input type = "text" placeholder = "Category" value = {category} onChange = {(event) => setCategory(event.target.value)}/>
            <button type = "submit">Add Project</button>
        </form>
    )
}

export default PortfolioForm;