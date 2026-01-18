//this is for search bar
const Searchbtn = (props) => {
    return (
        <input type = "text" placeholder = "Search projects" value = {props.search} onChange = {(event) => {
            props.setSearch(event.target.value)
        }}/>
    )
}

export default Searchbtn;