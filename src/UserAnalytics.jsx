import { useState, useMemo } from 'react';

const getAgedData = ( ) => {

}
const UserAnalytics = () => {
    const [users] = useState([]);
    const agedData = useMemo (() => getAgedData(users), [users]);

    return(
        <div>
            {agedData}
        </div>
    )
}

export default UserAnalytics;