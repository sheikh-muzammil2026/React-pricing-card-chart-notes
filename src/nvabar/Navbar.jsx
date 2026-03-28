import React, {  useState } from 'react';
import Navlinks from './Navlinks';
import { Menu, X } from 'lucide-react';


const navigationData = [
{ "id": 1, "name": "Home", "path": "/" },
{ "id": 2, "name": "About", "path": "/about" },
{ "id": 3, "name": "Services", "path": "/services" },
{ "id": 4, "name": "Portfolio", "path": "/portfolio" },
{ "id": 5, "name": "Projects", "path": "/projects" },
{ "id": 6, "name": "Blog", "path": "/blog" }
]

const links = navigationData.map(route => <Navlinks route={route}></Navlinks>)

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
        <nav className='flex justify-between shadow-md p-4'>

          
            {/* hambgar */}
            <span className='flex gap-2' onClick={() => setOpen(!open)} >
                {open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>}
               
                {/* logo */}
               <h2>My navbar</h2>

               <ul className={`md:hidden absolute transition-all duration-1000 py-2 bg-amber-200  hover:bg-amber-500
                ${open ? "top-10" : "-top-40"} `}
                >{open && links}</ul>
            </span>
            
            {/* link */}
            
            <ul className='hidden sm:flex gap-2.5'>{links}</ul>
            
             {/* btn */}
            <button className='btn btn-primary'>Sing in</button>
          

           
            
        </nav>
        
        </>
    );
};

export default Navbar;




// import { Menu, X } from 'lucide-react';
// import React, { useState } from 'react';

// const Navbar = () => {

//     const navigationData = [
// { "id": 1, "name": "Home", "path": "/" },
// { "id": 2, "name": "About", "path": "/about" },
// { "id": 3, "name": "Services", "path": "/services" },
// { "id": 4, "name": "Portfolio", "path": "/portfolio" },
// { "id": 5, "name": "Projects", "path": "/projects" },
// { "id": 6, "name": "Blog", "path": "/blog" }
// ]

// const [open, setOpen] = useState(false);

//     const handleMenu = () => {
//         setOpen(!open);
//     }
//     return (
//         <div className='flex gap-2 justify-between shadow-md p-4'>
//            <div className='flex gap-2'>
//             {
//                 open ? <X onClick={handleMenu} className="md:hidden"  /> :<Menu onClick={handleMenu} className='md:hidden'></Menu> 
//             }
            
//             <h4>My navbar</h4>
//            </div>
//            <ul className={`md:hidden bg-amber-200 absolute transition-all duration-1000
//             ${open ? 'top-9' : '-top-40'} `}>
//             {
//               navigationData.map(navbar => <li  key={navbar.id}>
//                     <a className='block hover:bg-amber-400 px-4' href={navbar.path}>{navbar.name}</a></li>)      
//             }
//            </ul>
//             <ul className='hidden sm:flex gap-2'>
//                 {
//                 navigationData.map(navbar => <li  key={navbar.id}>
//                     <a href={navbar.path}>{navbar.name}</a></li>)
//                 }
//             </ul>
//             <button className='btn btn-primary'>Sing in</button>
    
//         </div>
//     );
// };

// export default Navbar;