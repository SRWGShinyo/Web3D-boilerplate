import './style.css'
import { AmbientLight, BoxGeometry, Clock, DirectionalLight, LoadingManager, Mesh, MeshBasicMaterial, MeshNormalMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, Texture, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import gsap from 'gsap'

const sizes = {
  width: 800,
  height: 600
}

// Scene
const scene: Scene = new Scene()

// Lights
const light = new DirectionalLight(0xffffff,1);
light.position.set(3,5,2)
scene.add(light)
scene.add(new AmbientLight(0xffffff, 0.2))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.z = 2
scene.add(camera)

// Textures
const mat = new MeshBasicMaterial({color: 0xff0000})


// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

// Controls
const controls = new OrbitControls(camera, canvas)

// Cube
const cube = new Mesh(geometry, mat)
scene.add(cube)

const updateBasic = () => {
  cube.rotation.y += 0.01

  renderer.render(scene,camera)
  window.requestAnimationFrame(updateBasic)
}

let time = Date.now()
const updateTime = () => {
  const currentTime = Date.now()
  const deltaTime = currentTime - time
  time = currentTime

  cube.rotation.y += 0.001 * deltaTime

  renderer.render(scene, camera)
  window.requestAnimationFrame(updateTime)
}

const clock = new Clock()
const updateClock = () => {
  const elapsedTime = clock.getElapsedTime()

  cube.position.x = Math.cos(elapsedTime)
  cube.position.y = Math.sin(elapsedTime)

  renderer.render(scene, camera)
  window.requestAnimationFrame(updateClock)
}

let goLeft = false
const updateGSap = () => {
  renderer.render(scene, camera)

  cube.rotation.y += 0.01;
  goLeft ? gsap.to(cube.position, {duration: 1, delay: 0, x:2}).then(() => goLeft = false)
         : gsap.to(cube.position, {duration: 1, delay: 0, x: -2}).then(() => goLeft = true)

  window.requestAnimationFrame(updateGSap)
}

updateGSap()