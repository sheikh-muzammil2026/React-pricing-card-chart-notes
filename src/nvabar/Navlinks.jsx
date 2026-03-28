import React from 'react';

const Navlinks = ({route}) => {
    return (
        <>
        {
            <li>
                <a key={route.id} href={route.path}>{route.name}</a>
            </li>
        }
        </>
    );
};

export default Navlinks;
