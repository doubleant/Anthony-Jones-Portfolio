import Link from 'next/link'


export default function Navbar(){

    const navLinks = [{name: 'Home', path: '/'},{name: 'About', path: '/about'},{name:'Projects' ,path: '/projects'}, {name:'Blog', path: '/blog'}, {name: 'Contact', path: '/contact'}];


    return (
       <nav aria-label="Main Navigation" className="flex justify-between bg-blue-950 text-white p-4">
        <p>Anthony Jones</p>
        <ul className="flex gap-4">
           { navLinks.map((navLink) => {
            return <li key={navLink.path} className="hover:text-red-300 transition-colors duration-200"><Link href={navLink.path}>{navLink.name}</Link></li>
            })}
            
         
        </ul>
       </nav>
    )
}