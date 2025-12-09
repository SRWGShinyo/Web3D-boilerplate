import './style.css'
import { AmbientLight, AnimationMixer, BoxGeometry, Clock, Color, DirectionalLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import CANNON from 'cannon'

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}

// Scene
const scene: Scene = new Scene()

// Lights
const light = new DirectionalLight(0xffffff,1);
light.position.set(3,5,2)
scene.add(light)
scene.add(new AmbientLight(0xffffff, 0.8))

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.y = 2
camera.position.z = -3
scene.add(camera)

// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

// resize
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height)
})

// Controls
 const orbitControls = new OrbitControls(camera, canvas)


const clock = new Clock()
const update = () => {
  renderer.render(scene, camera)
  window.requestAnimationFrame(update)
}

update()