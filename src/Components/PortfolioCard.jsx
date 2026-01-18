//this handles component to display invdividual project details
const PortfolioCard = (props) => {
    return (
        <div className = "card">
            <h3>{props.project.title}</h3>
            <p>{props.project.description}</p>
            <span>{props.project.category}</span>
        </div>
    )
}

export default PortfolioCard;