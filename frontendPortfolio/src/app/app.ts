import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

export interface CVData {
  name:string,
  title: string,
  contact:{
    email: string,
    phone: number
  },
  summary:string,
  skills: Skill[]
}

export interface Skill{
  name:string
}

export interface Experience {
  company:string,
  role:string,
  duration: string,
  description: string[]
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  skillsArray: Skill[] = [
  // LENGUAJES Y FRAMEWORKS
  { name: 'Java'},
  { name: 'Spring Boot'}, // Avanzado
  { name: 'PHP - Laravel'}, // Intermedio
  { name: 'JavaScript - NodeJS',},
  { name: 'React'}, // Avanzado
  { name: 'Angular con Ionic'},
  
  // BASES DE DATOS
  { name: 'SQL (MySQL, PostgreSQL, MariaDB)'},
  { name: 'GCP - Cloud SQL'}, // Asumiendo que GCP - DB es Cloud SQL

  // CLOUD Y AUTOMATIZACIÓN
  { name: 'Google Cloud Platform (GCP)'},
  { name: 'Testing - JUnit, Mockito'}, // Avanzado
  
  // CONTROL DE VERSIONES
  { name: 'Git, GitHub, GitLab'}, // Nivel avanzado por uso constante

  // AGILE
  { name: 'Scrum'},
  { name: 'DevOps culture'}
];
  myCv: CVData = {
    name: "Alexia Mata",
    title: "Desarrolladora Fullstack / IA",
    contact: {
      email: "mataalexia95@gmail.com",
      phone: 7828802568
    },
    summary: "Desarrolladora Fullstack con" +
    "enfoque en backend, especializada en Java "+
    "React y PHP. He creado soluciones completas "+ 
    "como portales institucionales, microservicios"+
    "de facturación y modelos IA aplicados a ingeniería. "+
    "Reduje tiempos de respuesta en un 40% y mejoré "+
    "procesos críticos con herramientas modernas y "+
    "pensamiento estructurado.",
    skills: this.skillsArray
  }

  experienceList: Experience[] = [
  {
    company: 'Profeco',
    role: 'Desarrolladora Fullstack',
    duration: 'Mar 2025 - Actualidad',
    description: [
      'Desarrollo de aplicaciones institucionales front y back utilizando Java Spring Boot y JavaScript ES6, incluyendo una intranet y un portal del empleado.',
      'Desarrollo de funcionalidades en Java y React, implementación de servicios REST y análisis de código legado.',
      'Participación en equipos ágiles (Scrum) y gestión de incidencias, manteniendo KPIs de disponibilidad > 90%.',
      'Diseño y ejecución de propuestas técnicas para mejorar flujos existentes y reducir el retrabajo en un 30%.',
      'Automatización de procesos de facturación electrónica (CFDI 4.0), mejorando la trazabilidad y la precisión.',
    ]
  },
  {
    company: 'Pintacomex',
    role: 'Desarrolladora Fullstack en Automatización Comercial',
    duration: 'Ene 2024 - Ene 2025',
    description: [
      // Añade aquí los puntos clave de este rol
      'Diseño e implementación de módulos de automatización para flujos comerciales.',
      'Integración de APIs y servicios para optimizar la cadena de suministro.',
      'Mantenimiento y desarrollo de nuevas características para el sistema central de gestión.'
    ]
  },
  {
    company: 'CONAHCYT',
    role: 'Ingeniera de Modelado en Inteligencia Artificial Aplicada',
    duration: 'Ene 2022 - Ene 2025',
    description: [
      'Desarrollo de modelos de redes neuronales artificiales (ANN) para simular y predecir procesos en ingeniería energética.',
      'Optimización de la precisión predictiva en un ≈15% mediante técnicas de optimización (PSO y algoritmos genéticos).',
      'Reducción de tiempos de entrenamiento en ≈30% mediante ajustes de arquitectura y código eficiente en MATLAB/Python.'
    ]
  }
];

}
