type titleProps = {
    title: string
}

type descriptionProps = {
    description: string
}

type technologyProps = {
    language: string
}

export default function ProjectCard({title}: titleProps, {description}:descriptionProps, {language}:technologyProps){
    return (
        <>
        <h3>{title}</h3>
        <p>{description}</p>
        <p>{language}</p>
        
        </>
      
    )
}