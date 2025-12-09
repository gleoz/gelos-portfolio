import React, { useEffect, useState } from 'react';
import './Projects.css';
import CircularGallery from './CircularGallery';
import { supabase } from "../supabaseClient";

const Projects = () => {
  const [projectList, setProjectList] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching projects:', error);
    } else {
      // 👇 UPDATE THIS PART
      const formattedData = data.map((item) => ({
        image: item.image_url,
        text: item.title || '',
        link: item.project_url // <--- ADD THIS LINE (Must match Supabase column name)
      }));
      setProjectList(formattedData);
    }
  };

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
        {/* Only show gallery if we have projects */}
        {projectList.length > 0 ? (
          <CircularGallery 
            items={projectList} 
            bend={3} 
            textColor="#ffffff" 
            borderRadius={0.05} 
            scrollEase={0.05} 
          />
        ) : (
          <p style={{textAlign: 'center', color: 'white'}}>Loading projects...</p>
        )}
      </div>

    </section>
  );
};

export default Projects;