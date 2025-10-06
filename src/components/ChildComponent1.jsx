import PropTypes from "prop-types";
const ChildComponent1 = ({myName,count}) => {

    //console.log(props)

   // const{myName,count} = props

    console.log(count,myName)
    return (
        <div>
            {myName}
            <br/>
            {count}
        </div>
    );
};

ChildComponent1.propTypes = {
    myName : PropTypes.string,
    count : PropTypes.number,
}

export default ChildComponent1;