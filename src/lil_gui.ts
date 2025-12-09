import './style.css'
import { AmbientLight, BoxGeometry, DirectionalLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import * as lil from 'lil-gui'
import gsap from 'gsap'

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
scene.add(new AmbientLight(0xffffff, 0.2))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.z = 2
scene.add(camera)

// Textures
const mat = new MeshStandardMaterial({color: 0xff00ff, wireframe: true})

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

// Cube
const cube = new Mesh(geometry, mat)
scene.add(cube)

// gui
const gui = new lil.GUI()
gui.add(cube.position, 'x').min(-3).max(3).step(0.01)
gui.add(cube, 'visible')
gui.add(cube.material, 'wireframe')

const parameters = {
  color: 0xff00ff,
  spin: () => {gsap.to(cube.rotation, {duration: 1, y: cube.rotation.y + Math.PI * 2})}
}
gui.addColor(parameters, 'color').onChange(() => { mat.color.set(parameters.color)})
gui.add(parameters, 'spin')

const update = () => {
  renderer.render(scene, camera)
  window.requestAnimationFrame(update)
}

update()