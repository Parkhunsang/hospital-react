import { useState } from 'react'
import './styles/main.scss'
import IntroDoor from './components/home/IntroDoor'
import FastDiagnosis from './components/home/FastDiagnosis'
import News from './components/home/News'
import './App.css'

function App() {

  return (
    <>
      <IntroDoor />
      <FastDiagnosis />
      <News />
    </>
  )
}

export default App
