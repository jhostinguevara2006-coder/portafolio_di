import About from "./components/about/About"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import Main from "./components/main/Main"
import Projects from "./components/projects/Projects"

const App = () => {
  return (
    <>
      <Header/>
      <Main/>
      <About/>
      <Projects/>
      <Footer/>
    </>
  )
}

export default App