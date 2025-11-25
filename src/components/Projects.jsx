import './Projects.css'
import CircularGallery from './CircularGallery'

// 👇 1. IMPORT YOUR IMAGES HERE
// Make sure the filenames match exactly what is in your src/assets folder!
import image1 from '../assets/project1.jpg'
import image2 from '../assets/project2.jpg'
import image3 from '../assets/project3.jpg'
import image4 from '../assets/project4.jpg'
// import image5 from '../assets/project5.jpg' (Add more if you have them)

const Projects = () => {
  
  // 👇 2. USE THEM HERE
  const projectList = [
    { image: image1, text: '' },
    { image: image2, text: '' },
    { image: image3, text: '' },
    { image: image4, text: '' },
    // You can reuse images to fill the circle if you only have a few
    { image: image1, text: '' }, 
  ];

  return (
    <section id="projects" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      
      <h2 style={{ 
        fontSize: '3rem', 
        textAlign: 'center', 
        marginBottom: '10px', 
        color: 'white',
        fontWeight: '700'
      }}>
        My Work
      </h2>
      
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '50px' }}>
        Drag to explore my latest creations.
      </p>

      <div style={{ height: '600px', width: '100%', position: 'relative' }}>
        <CircularGallery 
          items={projectList} 
          bend={3} 
          textColor="#ffffff" 
          borderRadius={0.05} 
          scrollEase={0.05} 
        />
      </div>

    </section>
  )
}

export default Projects