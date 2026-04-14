const ListGroup = (props) => {

    const {items} = props;
    return(
        <ul class="list-group">

            {
                items.map((item) => 
                <li key={item} class="list-group-item">{item.name}</li> )
            }
  
 
</ul>
    );
}

ListGroup.defaultProps = {
    textProperty: "name",
    valueProperty: "_id"
}

export default ListGroup;