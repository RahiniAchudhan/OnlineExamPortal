function Student(props){
    const grade=props.total(props.data.mark);
    return(
        <div>
            <h1>Name: {props.data.name}</h1>
            <h1>Reg no: {props.data.Regno}</h1>
            <h1>Grade: {grade}</h1>
        {/* <p>{grade}</p> */}
        </div>
        
    ) 
}
export default Student;