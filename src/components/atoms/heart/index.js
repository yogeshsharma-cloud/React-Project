import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons';

const Like = (props) => {


    return (
        <FontAwesomeIcon
            icon={props.liked ? solidHeart : regularHeart}
            onClick={props.onClick}
            style={{ cursor: 'pointer' }}
        />
    );

}
export default Like;