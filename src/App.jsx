import { ScrollTrigger, SplitText } from 'gsap/all'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger, SplitText)

function App() {

  return (
    <div className='flex-center h-screen'> {/* h-screen same as h-[100vh] */}
     <h1 className='text-3xl text-indigo-300'>Hello GSAP</h1>
    </div>
  )
}

export default App


/*
  git init
  git add .
  git commit -m 'initial commit'
  git branch -M main
  git remote add origin https://github.com/Timeless-coder/gsap-cocktail.git
  git push -u origin main
*/