import './List.css'


function List({ items = [], title, emptyMessage ='Aucun élément à afficher' }) {
    if (!items || items.length ===0 ) {
        return (
            <div className="list-container">
                {title && <h2 className ="List-title">{title}</h2>}
                <p className="List-empty">{emptyMessage}</p>
            </div>
        )
    }
    return (
        <div className="list-container">
            {title && <h2 className ="List-title">{title}</h2>}
            <ul className="List">
                {items.map((item, index) => (
                    <li key={item.id || index } className="List-item">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default List