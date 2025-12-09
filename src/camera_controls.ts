import './style.css'
import { AmbientLight, BoxGeometry, Clock, DirectionalLight, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import { FirstPersonControls, OrbitControls } from 'three/examples/jsm/Addons.js'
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
const mat = new MeshBasicMaterial({color: 0xff00ff, wireframe: true})

// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

// customControl
const cursor = {
  x: 0,
  y: 0
}

window.addEventListener('mousemove', (event) => {
  cursor.x = event.clientX / sizes.width - 0.5
  cursor.y = - (event.clientY / sizes.height - 0.5)
})
const customControls = () =>{
  camera.position.x = Math.sin(cursor.x * Math.PI * 2) * 2
  camera.position.z = Math.cos(cursor.x * Math.PI * 2) * 2
  camera.position.y = cursor.y * 1.5
  camera.lookAt(cube.position)
}

// Controls
 const orbitControls = new OrbitControls(camera, canvas)
// const fpsControls = new FirstPersonControls(camera, canvas)
// fpsControls.movementSpeed = 1;
// fpsControls.lookSpeed = 0.1;

// Cube
const cube = new Mesh(geometry, mat)
scene.add(cube)

const clock = new Clock()
const update = () => {
  renderer.render(scene, camera)
  // customControls()
  //fpsControls.update(clock.getDelta())
  window.requestAnimationFrame(update)
}

update()